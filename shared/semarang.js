// Batas wilayah aplikasi: hanya Kota Semarang. Dipakai server (validasi lokasi, filter gempa)
// dan client (batas peta). File ini tidak memakai library apa pun.

/** Pusat peta: sekitar Simpang Lima. */
export const SEMARANG_CENTER = [-6.9932, 110.4203]

/** Kotak batas Kota Semarang beserta sedikit ruang di tepinya: [[selatan, barat], [utara, timur]]. */
export const SEMARANG_BOUNDS = [
  [-7.16, 110.24],
  [-6.88, 110.56],
]

/** Gempa BMKG hanya ditampilkan bila pusatnya dalam jarak ini dari pusat kota. */
export const QUAKE_RADIUS_KM = 150

export const inSemarang = (lat, lng) =>
  lat >= SEMARANG_BOUNDS[0][0] &&
  lat <= SEMARANG_BOUNDS[1][0] &&
  lng >= SEMARANG_BOUNDS[0][1] &&
  lng <= SEMARANG_BOUNDS[1][1]

/** Jarak dua titik di bumi (km), rumus haversine. */
export function distanceKm(lat1, lng1, lat2, lng2) {
  const rad = (d) => (d * Math.PI) / 180
  const dLat = rad(lat2 - lat1)
  const dLng = rad(lng2 - lng1)
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2
  return 6371 * 2 * Math.asin(Math.sqrt(a))
}

export const nearSemarang = (lat, lng) => distanceKm(lat, lng, SEMARANG_CENTER[0], SEMARANG_CENTER[1]) <= QUAKE_RADIUS_KM

/** Kelurahan/kecamatan untuk pencarian lokasi di form lapor. Koordinat: titik tengah kira-kira. */
export const SEMARANG_PLACES = [
  { name: 'Tanjung Mas, Semarang Utara', lat: -6.9535, lng: 110.4235 },
  { name: 'Tambak Lorok, Semarang Utara', lat: -6.9552, lng: 110.4402 },
  { name: 'Kaligawe, Gayamsari', lat: -6.9685, lng: 110.4560 },
  { name: 'Genuk, Genuk', lat: -6.9640, lng: 110.4770 },
  { name: 'Pasar Johar, Semarang Tengah', lat: -6.9726, lng: 110.4260 },
  { name: 'Simpang Lima, Semarang Tengah', lat: -6.9902, lng: 110.4229 },
  { name: 'Tugu Muda, Semarang Tengah', lat: -6.9840, lng: 110.4093 },
  { name: 'Mangkang, Tugu', lat: -6.9780, lng: 110.3000 },
  { name: 'Ngaliyan, Ngaliyan', lat: -7.0050, lng: 110.3480 },
  { name: 'Semarang Barat, Krapyak', lat: -6.9860, lng: 110.3870 },
  { name: 'Candisari, Candisari', lat: -7.0050, lng: 110.4260 },
  { name: 'Gajahmungkur, Gajahmungkur', lat: -7.0220, lng: 110.4150 },
  { name: 'Banyumanik, Banyumanik', lat: -7.0690, lng: 110.4290 },
  { name: 'Tembalang, Tembalang', lat: -7.0500, lng: 110.4700 },
  { name: 'Pedurungan, Pedurungan', lat: -7.0000, lng: 110.4830 },
  { name: 'Gunungpati, Gunungpati', lat: -7.0850, lng: 110.3600 },
  { name: 'Kandri, Gunungpati', lat: -7.0720, lng: 110.3430 },
  { name: 'Mijen, Mijen', lat: -7.0610, lng: 110.3300 },
]
