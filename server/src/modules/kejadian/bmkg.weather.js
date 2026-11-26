// Mengambil peringatan dini cuaca ekstrem resmi dari RSS Nowcast BMKG untuk wilayah Jawa Tengah / Semarang.
// Menggunakan cache memori 5 menit dan fallback aman (array kosong) bila BMKG sedang tidak merespons.
import { SEMARANG_CENTER } from '../../../../shared/semarang.js'

const NOWCAST_RSS = 'https://www.bmkg.go.id/alerts/nowcast/id'
const CACHE_SECONDS = 300
const TIMEOUT_MS = 6_000

const decodeXml = (s = '') =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

function extractTag(xml, tag) {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'))
  return m ? decodeXml(m[1]) : ''
}

/** Parsing item RSS peringatan dini BMKG yang relevan dengan Semarang / Jawa Tengah. */
export function parseBmkgWeatherRss(xml) {
  const items = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? []
  const results = []
  for (let i = 0; i < items.length; i++) {
    const raw = items[i]
    const title = extractTag(raw, 'title')
    const desc = extractTag(raw, 'description')
    const pubDate = extractTag(raw, 'pubDate')
    const haystack = `${title} ${desc}`.toLowerCase()
    if (!haystack.includes('semarang') && !haystack.includes('jawa tengah')) continue

    const isDirectSemarang = haystack.includes('semarang')
    const parsedTime = pubDate ? Date.parse(pubDate) : NaN
    results.push({
      id: `BMKG-CUACA-${i + 1}`,
      hazard: haystack.includes('banjir') ? 'banjir' : 'angin',
      title: title || 'Peringatan Dini Cuaca Ekstrem',
      place: isDirectSemarang ? 'Wilayah Kota Semarang' : 'Wilayah Jawa Tengah (sekitar Semarang)',
      region: 'Jawa Tengah',
      status: isDirectSemarang ? 'siaga' : 'waspada',
      lat: SEMARANG_CENTER[0] + 0.008 * (i % 3),
      lng: SEMARANG_CENTER[1] - 0.008 * (i % 3),
      source: 'BMKG Nowcast',
      facts: [{ label: 'Peringatan', value: desc.slice(0, 220) || title }],
      guidance: [
        'Pantau perkembangan cuaca dan hindari berteduh di bawah pohon besar atau baliho.',
        'Waspadai potensi genangan cepat di kawasan pesisir dan aliran sungai.',
      ],
      time: Number.isFinite(parsedTime) ? new Date(parsedTime).toISOString() : new Date().toISOString(),
    })
  }
  return results.slice(0, 3)
}

let cache = null

export async function getWeatherAlerts() {
  const age = cache ? (Date.now() - cache.at) / 1000 : Infinity
  if (age < CACHE_SECONDS) return cache.items

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(NOWCAST_RSS, { signal: controller.signal })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const xml = await res.text()
    const items = parseBmkgWeatherRss(xml)
    cache = { items, at: Date.now() }
    return items
  } catch {
    return cache?.items ?? []
  } finally {
    clearTimeout(timer)
  }
}
