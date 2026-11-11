export function formatAgo(min: number) {
  if (min < 1) return 'baru saja'
  if (min < 60) return `${min} menit lalu`
  const h = Math.floor(min / 60)
  if (h < 24) return `${h} jam lalu`
  return `${Math.floor(h / 24)} hari lalu`
}

export function formatClock(d: Date) {
  return (
    d
      .toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' })
      .replace(':', '.') + ' WIB'
  )
}

/** Waktu absolut: "15.13 WIB" untuk hari ini, "30 Okt, 03.32 WIB" untuk hari lain. */
export function formatWhen(d: Date) {
  const day = (x: Date) => x.toLocaleDateString('id-ID', { timeZone: 'Asia/Jakarta' })
  if (day(d) === day(new Date())) return formatClock(d)
  const date = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', timeZone: 'Asia/Jakarta' })
  return `${date}, ${formatClock(d)}`
}

export const minutesSince = (iso: string) => Math.max(0, Math.floor((Date.now() - Date.parse(iso)) / 60_000))
