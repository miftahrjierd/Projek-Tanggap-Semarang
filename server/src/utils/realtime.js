// Kanal SSE sederhana untuk pembaruan real-time ke peta publik dan antrean moderasi.
const MAX_SSE_PER_IP = 5
const MAX_SSE_TOTAL = 200

const channels = {
  public: new Set(),
  admin: new Set(),
}
const connectionsPerIp = new Map() // ip -> count

/** Mendaftarkan response Express sebagai pelanggan SSE pada kanal tertentu (dibatasi agar anti-DoS). */
export function subscribeChannel(channel, req, res) {
  const set = channels[channel]
  const ip = req.ip || 'unknown'
  const activeFromIp = connectionsPerIp.get(ip) ?? 0

  if (activeFromIp >= MAX_SSE_PER_IP) {
    return res.status(429).json({ error: 'Terlalu banyak koneksi real-time dari perangkat ini.' })
  }
  if (set.size >= MAX_SSE_TOTAL) {
    return res.status(503).json({ error: 'Koneksi pembaruan sedang penuh. Coba lagi sebentar.' })
  }

  connectionsPerIp.set(ip, activeFromIp + 1)

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8')
  res.setHeader('Cache-Control', 'no-cache, no-transform')
  res.setHeader('Connection', 'keep-alive')
  res.flushHeaders?.()
  res.write(': connected\n\n')

  set.add(res)

  const heartbeat = setInterval(() => {
    if (!res.writableEnded) res.write(': ping\n\n')
  }, 25_000)

  req.on('close', () => {
    clearInterval(heartbeat)
    set.delete(res)
    const next = (connectionsPerIp.get(ip) ?? 1) - 1
    if (next <= 0) connectionsPerIp.delete(ip)
    else connectionsPerIp.set(ip, next)
  })
}

/** Mengirim sinyal pembaruan ke seluruh pelanggan pada kanal tersebut. */
export function broadcast(channel, event, data = {}) {
  const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`
  for (const res of channels[channel]) {
    if (!res.writableEnded) res.write(payload)
  }
}
