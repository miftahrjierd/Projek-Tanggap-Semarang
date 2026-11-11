// Logika sederhana tanpa AI: mencari panduan yang cocok dan mendeteksi tanda bahaya.
// Tidak memakai library Node, jadi bisa dipakai di server dan di browser (mode offline).

import { GUIDES } from './guides.js'

// Kata/frasa yang menandakan kondisi bisa mengancam nyawa.
const DANGER = [
  'tidak sadar', 'tidak bernapas', 'tidak napas', 'henti jantung', 'kejang', 'menyembur',
  'darah banyak', 'banyak darah', 'berdarah banyak', 'berdarah hebat', 'pendarahan hebat', 'perdarahan hebat', 'tenggelam', 'tersetrum', 'kesetrum', 'tersengat listrik',
  'sesak', 'tertimbun', 'tertimpa', 'terjebak', 'bibir biru', 'nyeri dada', 'dada sakit',
  'hanyut', 'tidak bergerak', 'tulang menembus',
]

const normalize = (text) => ` ${text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ')} `

/** True bila teks menyebut tanda bahaya. Dipakai untuk memunculkan "Telepon 112 sekarang". */
export function isUrgent(text) {
  const t = normalize(text)
  return DANGER.some((word) => t.includes(` ${word}`))
}

/** Panduan paling cocok berdasarkan jumlah kata kunci yang muncul. */
export function findGuides(text, limit = 2) {
  const t = normalize(text)
  return GUIDES.map((guide) => ({
    guide,
    score: guide.keywords.filter((k) => t.includes(` ${k}`)).length,
  }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.guide)
}
