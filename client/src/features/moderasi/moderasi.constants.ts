import type { ReportStatus } from '@/lib/types'

export const REASONS = [
  'Duplikat laporan lain',
  'Lokasi tidak jelas',
  'Bukan kejadian bencana',
  'Informasi tidak cukup',
]

export const TABS: { id: ReportStatus; label: string; title: string; hint: string; empty: string }[] = [
  {
    id: 'menunggu',
    label: 'Menunggu',
    title: 'Menunggu moderasi',
    hint: 'Terlama di bawah. Pintasan: S setujui, T tolak.',
    empty: 'Antrean kosong. Laporan baru akan muncul di sini.',
  },
  {
    id: 'disetujui',
    label: 'Disetujui',
    title: 'Laporan disetujui',
    hint: 'Riwayat keputusan, terbaru di atas.',
    empty: 'Belum ada laporan yang disetujui.',
  },
  {
    id: 'ditolak',
    label: 'Ditolak',
    title: 'Laporan ditolak',
    hint: 'Riwayat keputusan, terbaru di atas.',
    empty: 'Belum ada laporan yang ditolak.',
  },
]
