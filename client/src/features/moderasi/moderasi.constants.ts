import type { ReportSeverity, ReportStatus } from '@/lib/types'

export const REASONS = [
  'Duplikat laporan lain',
  'Lokasi tidak jelas',
  'Bukan kejadian bencana',
  'Informasi tidak cukup',
]

export const SEVERITY_OPTIONS: { value: ReportSeverity; label: string }[] = [
  { value: 'waspada', label: 'Waspada' },
  { value: 'siaga', label: 'Siaga' },
  { value: 'awas', label: 'Awas' },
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
    hint: 'Sedang tampil di peta Pantau. Tandai selesai jika sudah ditangani.',
    empty: 'Belum ada laporan yang sedang tayang di peta.',
  },
  {
    id: 'selesai',
    label: 'Selesai',
    title: 'Laporan selesai',
    hint: 'Sudah ditangani dan tidak lagi tampil di peta aktif.',
    empty: 'Belum ada laporan yang ditandai selesai.',
  },
  {
    id: 'ditolak',
    label: 'Ditolak',
    title: 'Laporan ditolak',
    hint: 'Riwayat keputusan, terbaru di atas.',
    empty: 'Belum ada laporan yang ditolak.',
  },
]
