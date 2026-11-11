// Mengambil data gempa dari BMKG dan mengubahnya ke format "kejadian" aplikasi.
// Sumber: https://data.bmkg.go.id (gempaterkini = 15 gempa M5+, gempadirasakan = 15 gempa dirasakan)

// Singkatan provinsi yang dipakai BMKG di kolom "Wilayah".
const PROVINCES = {
  ACEH: 'Aceh', SUMUT: 'Sumatera Utara', SUMBAR: 'Sumatera Barat', RIAU: 'Riau', KEPRI: 'Kepulauan Riau',
  JAMBI: 'Jambi', BENGKULU: 'Bengkulu', SUMSEL: 'Sumatera Selatan', BABEL: 'Bangka Belitung',
  LAMPUNG: 'Lampung', BANTEN: 'Banten', DKI: 'DKI Jakarta', JABAR: 'Jawa Barat', JATENG: 'Jawa Tengah',
  DIY: 'DI Yogyakarta', JATIM: 'Jawa Timur', BALI: 'Bali', NTB: 'Nusa Tenggara Barat',
  NTT: 'Nusa Tenggara Timur', KALBAR: 'Kalimantan Barat', KALTENG: 'Kalimantan Tengah',
  KALSEL: 'Kalimantan Selatan', KALTIM: 'Kalimantan Timur', KALTARA: 'Kalimantan Utara',
  SULUT: 'Sulawesi Utara', GORONTALO: 'Gorontalo', SULTENG: 'Sulawesi Tengah', SULBAR: 'Sulawesi Barat',
  SULSEL: 'Sulawesi Selatan', SULTRA: 'Sulawesi Tenggara', MALUKU: 'Maluku', MALUT: 'Maluku Utara',
  PAPUA: 'Papua', PAPUABRT: 'Papua Barat', PAPUABRTDY: 'Papua Barat Daya', PAPUATGH: 'Papua Tengah',
  PAPUAPGNGN: 'Papua Pegunungan', PAPUASLT: 'Papua Selatan',
}

const ROMAN = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10 }

/** Skala MMI tertinggi dari teks "II - III Ternate, II Minahasa" → 3 */
function maxMmi(text) {
  const found = (text ?? '').match(/\b[IVX]+\b/g) ?? []
  return Math.max(0, ...found.map((r) => ROMAN[r] ?? 0))
}

/**
 * Status turunan aplikasi ini, BUKAN status resmi BMKG.
 * Aturan ini juga dijelaskan ke pengguna di landing ("Cara kerja dan batasan").
 */
export function quakeStatus(magnitude, potensi, dirasakan) {
  const tsunami = potensi && /berpotensi tsunami/i.test(potensi) && !/tidak/i.test(potensi)
  if (tsunami) return 'awas'
  if (magnitude >= 6) return 'siaga'
  if (magnitude >= 5 || maxMmi(dirasakan) >= 4) return 'waspada'
  return 'aman'
}

function titleCase(text) {
  return text.toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (_, before, letter) => before + letter.toUpperCase())
}

/**
 * "169 km BaratLaut TANIMBAR-MALUKU" → { place: "169 km barat laut Tanimbar", region: "Maluku" }
 */
export function formatWilayah(raw) {
  let text = raw.replace(/^Pusat gempa berada di (darat|laut)\s*/i, '').trim()
  text = text.replace(/(Barat|Timur)(Laut|Daya)/g, '$1 $2')

  const match = text.match(/^([\d.,]+\s*km)\s+(barat laut|barat daya|timur laut|tenggara|barat|timur|utara|selatan)\s+(.+)$/i)
  const distance = match ? `${match[1]} ${match[2].toLowerCase()} ` : ''
  const parts = (match ? match[3] : text).split('-').map((p) => p.trim()).filter(Boolean)

  let region = ''
  const last = parts[parts.length - 1]?.toUpperCase()
  if (parts.length > 1 && PROVINCES[last]) {
    region = PROVINCES[last]
    parts.pop()
  }
  const place = parts.map((p) => titleCase(p.replace(/\.(?=\S)/g, '. '))).join(', ')
  return { place: distance + place, region }
}

/** Satu baris data BMKG → satu "kejadian". `felt` = data yang sama dari daftar gempa dirasakan. */
export function toEvent(quake, felt) {
  const [lat, lng] = quake.Coordinates.split(',').map(Number)
  const magnitude = Number(quake.Magnitude)
  const depthKm = parseInt(quake.Kedalaman, 10)
  const dirasakan = felt?.Dirasakan ?? quake.Dirasakan
  const potensi = quake.Potensi ?? felt?.Potensi
  const status = quakeStatus(magnitude, potensi, dirasakan)
  const mag = magnitude.toLocaleString('id-ID', { minimumFractionDigits: 1 })

  const facts = [
    { label: 'Magnitudo', value: mag },
    { label: 'Kedalaman', value: `${depthKm} km` },
  ]
  if (potensi) facts.push({ label: 'Potensi tsunami', value: potensi })
  if (dirasakan) facts.push({ label: 'Dirasakan (MMI)', value: dirasakan })

  return {
    id: `bmkg-${quake.DateTime}`,
    hazard: 'gempa',
    title: `Gempa M${mag}`,
    ...formatWilayah(quake.Wilayah),
    status,
    lat,
    lng,
    source: 'BMKG',
    facts,
    guidance:
      status === 'awas'
        ? ['Segera menjauh dari pantai ke tempat yang lebih tinggi.', 'Ikuti arahan petugas dan informasi resmi BMKG.']
        : ['Waspadai gempa susulan.', 'Periksa retakan pada dinding sebelum masuk kembali ke rumah.'],
    time: quake.DateTime,
    magnitude,
    depthKm,
  }
}
