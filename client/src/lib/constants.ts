import type { IconName } from '@/components/icons/Icon'
import type { Hazard } from './types'

export const HAZARDS: { id: Hazard; label: string; icon: IconName }[] = [
  { id: 'banjir', label: 'Banjir', icon: 'banjir' },
  { id: 'gempa', label: 'Gempa bumi', icon: 'gempa' },
  { id: 'longsor', label: 'Tanah longsor', icon: 'longsor' },
  { id: 'kebakaran', label: 'Kebakaran', icon: 'kebakaran' },
  { id: 'angin', label: 'Angin kencang', icon: 'angin' },
  { id: 'erupsi', label: 'Erupsi gunung api', icon: 'erupsi' },
]

export const hazardOf = (id: Hazard) => HAZARDS.find((h) => h.id === id)!

// Nomor layanan darurat nasional & Kota Semarang (referensi Pemkot Semarang / BPBD / Kemenkes).
export const EMERGENCY_NUMBERS = [
  { name: 'Call Center Darurat Kota Semarang', number: '112', note: 'Gratis 24 jam, semua operator' },
  { name: 'Ambulans Hebat Kota Semarang', number: '1500132', note: 'Gawat darurat medis Pemkot Semarang' },
  { name: 'BPBD Kota Semarang (Pusdalops)', number: '0246730212', note: 'Penanggulangan bencana Kota Semarang' },
  { name: 'PMI Kota Semarang', number: '0243541237', note: 'Pertolongan pertama & ambulans' },
  { name: 'Basarnas (SAR)', number: '115', note: 'Pencarian dan pertolongan' },
  { name: 'Pemadam Kebakaran', number: '113', note: 'Kebakaran & evakuasi darurat' },
  { name: 'Polisi', number: '110', note: 'Keamanan & lalu lintas darurat' },
]
