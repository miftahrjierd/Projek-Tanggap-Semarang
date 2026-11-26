// Tipe data yang dipakai bersama oleh semua fitur. Bentuknya sama dengan respons backend.

export type Status = 'aman' | 'waspada' | 'siaga' | 'awas'
export type ReportSeverity = 'waspada' | 'siaga' | 'awas'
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

export type ReportStatus = 'menunggu' | 'disetujui' | 'selesai' | 'ditolak'

/** Laporan warga untuk moderator, sesuai respons GET /api/admin/reports. */
export type Report = {
  id: string
  hazard: Hazard
  place: string
  reporter: string
  phone?: string | null
  description: string
  hasPhoto: boolean
  photoUrl: string | null
  hasPhone: boolean
  lat: number
  lng: number
  similar: number
  status: ReportStatus
  severity: ReportSeverity
  createdAt: string
  decidedAt?: string
  reason?: string
  note?: string
}

/** Status laporan publik untuk pelacakan oleh warga, sesuai GET /api/reports/:id. */
export type PublicReportStatus = {
  id: string
  hazard: Hazard
  title: string
  place: string
  status: ReportStatus
  severity: ReportSeverity
  reason?: string
  note?: string
  createdAt: string
  decidedAt?: string
}

export type Admin = { id: number; username: string; name: string }
