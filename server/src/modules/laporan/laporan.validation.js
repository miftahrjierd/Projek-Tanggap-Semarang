import { inSemarang } from '../../../../shared/semarang.js'
import { badRequest } from '../../utils/httpError.js'

export const HAZARDS = {
  banjir: 'Banjir',
  gempa: 'Gempa bumi',
  longsor: 'Tanah longsor',
  kebakaran: 'Kebakaran',
  angin: 'Angin kencang',
  erupsi: 'Erupsi gunung api',
}

export const REPORT_STATUSES = ['menunggu', 'disetujui', 'selesai', 'ditolak']
export const SEVERITIES = ['waspada', 'siaga', 'awas']

/** Memeriksa isi form laporan. Mengembalikan data bersih, atau melempar galat 400 dengan pesan yang jelas. */
export function validateNewReport(body = {}) {
  const hazard = String(body.hazard ?? '')
  const lat = Number(body.lat)
  const lng = Number(body.lng)
  const description = String(body.description ?? '').trim()
  const place = String(body.place ?? '').trim().slice(0, 120)
  const phone = String(body.phone ?? '').trim()

  if (!HAZARDS[hazard]) throw badRequest('Jenis kejadian tidak dikenal.')
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || !inSemarang(lat, lng))
    throw badRequest('Lokasi harus berada di wilayah Kota Semarang.')
  if (description.length < 10) throw badRequest('Deskripsi minimal 10 karakter.')
  if (description.length > 1000) throw badRequest('Deskripsi maksimal 1.000 karakter.')
  if (phone && (phone.length > 24 || phone.replace(/\D/g, '').length < 9)) {
    throw badRequest('Nomor HP tidak valid (9–24 karakter).')
  }

  return { hazard, lat, lng, place, description, phone }
}

/** Memeriksa keputusan moderator. */
export function validateDecision(body = {}) {
  const status = String(body.status ?? '')
  const severity = body.severity ? String(body.severity) : undefined
  const reason = String(body.reason ?? '').trim()
  const note = String(body.note ?? '').trim().slice(0, 500)

  if (!REPORT_STATUSES.includes(status))
    throw badRequest('Status harus disetujui, selesai, ditolak, atau menunggu.')
  if (severity && !SEVERITIES.includes(severity))
    throw badRequest('Tingkat bahaya harus waspada, siaga, atau awas.')
  if (status === 'ditolak' && !reason) throw badRequest('Alasan penolakan wajib diisi.')

  return { status, severity, reason, note }
}
