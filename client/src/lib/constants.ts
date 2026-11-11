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

// TODO: verifikasi — semua nomor wajib dicek ke situs resmi BNPB, Basarnas, dan Kemenkes sebelum rilis.
export const EMERGENCY_NUMBERS = [
  { name: 'Panggilan darurat nasional', number: '112', note: 'Gratis, semua operator' },
  { name: 'Basarnas (pencarian dan pertolongan)', number: '115', note: '' },
  { name: 'Ambulans dan gawat darurat medis', number: '119', note: '' },
  { name: 'Pemadam kebakaran', number: '113', note: '' },
  { name: 'Polisi', number: '110', note: '' },
  { name: 'Pusat panggilan BNPB', number: '117', note: '' },
]
