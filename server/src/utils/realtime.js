// Kanal SSE sederhana untuk pembaruan real-time ke peta publik dan antrean moderasi.
const channels = {
  public: new Set(),
  admin: new Set(),
}

/** Mendaftarkan response Express sebagai pelanggan SSE pada kanal tertentu. */
export function subscribeChannel(channel, req, res) {
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8')
  res.setHeader('Cache-Control', 'no-cache, no-transform')
  res.setHeader('Connection', 'keep-alive')
  res.flushHeaders?.()
  res.write(': connected\n\n')

  const set = channels[channel]
  set.add(res)

  const heartbeat = setInterval(() => {
    if (!res.writableEnded) res.write(': ping\n\n')
  }, 25_000)

  req.on('close', () => {
    clearInterval(heartbeat)
    set.delete(res)
  })
}

/** Mengirim sinyal pembaruan ke seluruh pelanggan pada kanal tersebut. */
export function broadcast(channel, event, data = {}) {
  const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`
  for (const res of channels[channel]) {
    if (!res.writableEnded) res.write(payload)
  }
}
