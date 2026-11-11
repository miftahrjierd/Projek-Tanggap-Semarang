// Mengambil data gempa dari BMKG (gempaterkini + gempadirasakan) dan menyimpannya di cache memori.
import { nearSemarang } from '../../../../shared/semarang.js'
import { toEvent } from './bmkg.mapper.js'

const BMKG = 'https://data.bmkg.go.id/DataMKG/TEWS'
const CACHE_SECONDS = 60 // jangan memanggil BMKG lebih sering dari ini
const TIMEOUT_MS = 10_000

async function getList(name, signal) {
  const res = await fetch(`${BMKG}/${name}.json`, { signal })
  if (!res.ok) throw new Error(`BMKG ${name}: HTTP ${res.status}`)
  const list = (await res.json())?.Infogempa?.gempa
  return Array.isArray(list) ? list : list ? [list] : []
}

/** Gabungkan dua daftar BMKG (gempa yang sama digabung), lalu simpan yang dekat Semarang saja. */
export async function fetchQuakes() {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const [terkini, dirasakan] = await Promise.allSettled([
      getList('gempaterkini', controller.signal),
      getList('gempadirasakan', controller.signal),
    ])
    if (terkini.status === 'rejected' && dirasakan.status === 'rejected') throw terkini.reason

    const listA = terkini.status === 'fulfilled' ? terkini.value : []
    const listB = dirasakan.status === 'fulfilled' ? dirasakan.value : []
    const feltByTime = new Map(listB.map((q) => [q.DateTime, q]))
    const byTime = new Map()
    for (const q of listA) byTime.set(q.DateTime, toEvent(q, feltByTime.get(q.DateTime)))
    for (const q of listB) if (!byTime.has(q.DateTime)) byTime.set(q.DateTime, toEvent(q))
    return [...byTime.values()].filter((e) => nearSemarang(e.lat, e.lng))
  } finally {
    clearTimeout(timer)
  }
}

let cache = null // { quakes, fetchedAt }

/**
 * Gempa terbaru dengan cache.
 * - stale: true  → BMKG gagal, memakai data terakhir yang berhasil.
 * - quakes: null → BMKG gagal dan belum pernah berhasil.
 */
export async function getQuakes() {
  const age = cache ? (Date.now() - Date.parse(cache.fetchedAt)) / 1000 : Infinity
  if (age < CACHE_SECONDS) return { ...cache, stale: false }
  try {
    cache = { quakes: await fetchQuakes(), fetchedAt: new Date().toISOString() }
    return { ...cache, stale: false }
  } catch (err) {
    console.warn('[bmkg] gagal mengambil data:', err.message)
    return cache ? { ...cache, stale: true } : { quakes: null, fetchedAt: null, stale: true }
  }
}
