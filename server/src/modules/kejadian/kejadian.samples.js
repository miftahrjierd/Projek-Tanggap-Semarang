// Data contoh kejadian di Semarang. Selalu diberi label "data contoh" di UI.
// Waktunya dihitung ulang tiap server menyala.
const ago = (m) => new Date(Date.now() - m * 60_000).toISOString()

export const sampleEvents = () => [
  {
    id: 's-rob-tambaklorok',
    hazard: 'banjir',
    title: 'Banjir rob',
    place: 'Tambak Lorok, Semarang Utara',
    region: 'Kota Semarang',
    status: 'siaga',
    lat: -6.9552,
    lng: 110.4402,
    time: ago(25),
    source: 'BPBD Kota Semarang',
    facts: [
      { label: 'Ketinggian air', value: '40–70 cm' },
      { label: 'Penyebab', value: 'Pasang air laut' },
      { label: 'Wilayah terdampak', value: '2 kelurahan pesisir' },
    ],
    guidance: [
      'Pindahkan barang elektronik dan dokumen ke tempat tinggi.',
      'Matikan listrik dari meteran bila air masuk rumah.',
      'Jangan melewati genangan yang dalam atau berarus.',
    ],
    sample: true,
  },
  {
    id: 's-longsor-gunungpati',
    hazard: 'longsor',
    title: 'Tanah longsor',
    place: 'Kel. Sekaran, Gunungpati',
    region: 'Kota Semarang',
    status: 'waspada',
    lat: -7.0594,
    lng: 110.3869,
    time: ago(130),
    source: 'BPBD Kota Semarang',
    facts: [
      { label: 'Panjang longsoran', value: '±12 m' },
      { label: 'Rumah terdampak', value: '2 rumah' },
    ],
    guidance: ['Jauhi tebing dan lereng saat hujan deras.', 'Lapor bila terlihat retakan tanah baru.'],
    sample: true,
  },
  {
    id: 's-angin-ngaliyan',
    hazard: 'angin',
    title: 'Angin kencang',
    place: 'Ngaliyan',
    region: 'Kota Semarang',
    status: 'waspada',
    lat: -7.005,
    lng: 110.348,
    time: ago(300),
    source: 'BPBD Kota Semarang',
    facts: [{ label: 'Dampak', value: 'Pohon tumbang, atap rumah terbuka' }],
    guidance: ['Berlindung di bangunan kokoh.', 'Jauhi pohon besar, baliho, dan tiang listrik.'],
    sample: true,
  },
]
