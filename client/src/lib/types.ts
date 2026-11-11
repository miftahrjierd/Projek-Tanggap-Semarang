// Tipe data yang dipakai bersama oleh semua fitur. Bentuknya sama dengan respons backend.

export type Status = 'aman' | 'waspada' | 'siaga' | 'awas'
export type Hazard = 'banjir' | 'gempa' | 'longsor' | 'kebakaran' | 'angin' | 'erupsi'

/** Satu kejadian, sesuai respons GET /api/events. */
export type DisasterEvent = {
  id: string
  hazard: Hazard
  title: string
  place: string
  region: string
  status: Status
  lat: number
  lng: number
  /** Dihitung di client dari `time`. */
  minutesAgo: number
  source: string
  facts: { label: string; value: string }[]
  guidance: string[]
  isNew?: boolean
  time?: string
  /** True bila bukan data real-time. Wajib diberi label di UI. */
  sample?: boolean
  magnitude?: number
  depthKm?: number
  photoUrl?: string
}

export type ReportStatus = 'menunggu' | 'disetujui' | 'ditolak'

/** Laporan warga untuk moderator, sesuai respons GET /api/admin/reports. */
export type Report = {
  id: string
  hazard: Hazard
  place: string
  reporter: string
  description: string
  hasPhoto: boolean
  photoUrl: string | null
  hasPhone: boolean
  lat: number
  lng: number
  similar: number
  status: ReportStatus
  createdAt: string
  decidedAt?: string
  reason?: string
  note?: string
}

export type Admin = { id: number; username: string; name: string }
