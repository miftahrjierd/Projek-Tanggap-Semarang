import { distanceKm } from '../../../../shared/semarang.js'
import { notFound } from '../../utils/httpError.js'
import { broadcast } from '../../utils/realtime.js'
import { insertAuditLog } from '../auth/auth.repository.js'
import { toEventDto, toPublicStatusDto, toReportDto } from './laporan.mapper.js'
import {
  countReportsByHazard,
  countReportsByStatus,
  findReport,
  insertReport,
  listAllReportsForExport,
  listApprovedReports,
  listRecentByHazard,
  listReportsByStatus,
  nextReportId,
  updateDecision,
} from './laporan.repository.js'
import { HAZARDS, validateDecision, validateNewReport } from './laporan.validation.js'

const SIMILAR_RADIUS_KM = 0.5
const SIMILAR_WINDOW_MS = 24 * 3600_000

/** Warga mengirim laporan baru. `photoFile` = nama file hasil unggahan (boleh kosong). */
export function createReport(body, photoFile) {
  const data = validateNewReport(body)
  const since = new Date(Date.now() - SIMILAR_WINDOW_MS).toISOString()
  const similar = listRecentByHazard(data.hazard, since).filter(
    (r) => distanceKm(r.lat, r.lng, data.lat, data.lng) <= SIMILAR_RADIUS_KM,
  ).length

  const report = {
    id: nextReportId(),
    ...data,
    place: data.place || `${data.lat.toFixed(4)}, ${data.lng.toFixed(4)}`,
    photoPath: photoFile ?? null,
    similar,
    createdAt: new Date().toISOString(),
  }
  insertReport(report)
  broadcast('admin', 'reports-updated', { id: report.id, action: 'baru' })
  return { id: report.id, status: 'menunggu' }
}

/** Warga melacak status laporannya berdasarkan ID (contoh: LP-1001). */
export function getPublicReportStatus(rawId) {
  const id = String(rawId ?? '').trim().toUpperCase()
  const row = findReport(id)
  if (!row) throw notFound(`Laporan dengan nomor ${id || '(kosong)'} tidak ditemukan.`)
  return toPublicStatusDto(row)
}

export const listForAdmin = (status = 'menunggu') => listReportsByStatus(status).map(toReportDto)

export function countsForAdmin() {
  const counts = { menunggu: 0, disetujui: 0, selesai: 0, ditolak: 0 }
  for (const { status, n } of countReportsByStatus()) counts[status] = n
  return counts
}

/** Moderator menyetujui, menandai selesai, menolak, atau mengurungkan keputusan. */
export function decide(id, body, adminId) {
  const { status, severity, reason, note } = validateDecision(body)
  const existing = findReport(id)
  if (!existing) throw notFound('Laporan tidak ditemukan.')

  updateDecision({
    id,
    status,
    severity: status === 'disetujui' ? (severity ?? 'waspada') : undefined,
    reason: status === 'ditolak' ? reason : null,
    note: status === 'ditolak' && note ? note : null,
    decidedAt: status === 'menunggu' ? null : new Date().toISOString(),
    decidedBy: status === 'menunggu' ? null : adminId,
  })

  const detail =
    status === 'disetujui'
      ? `Status peta: ${severity ?? 'waspada'}`
      : status === 'ditolak'
        ? `${reason}${note ? ` (${note})` : ''}`
        : status === 'selesai'
          ? 'Ditandai selesai ditangani'
          : 'Dikembalikan ke antrean menunggu'

  insertAuditLog({ adminId, action: `laporan_${status}`, targetId: id, detail })
  broadcast('admin', 'reports-updated', { id, status })
  if (existing.status === 'disetujui' || status === 'disetujui') {
    broadcast('public', 'events-updated', { id, status })
  }

  return toReportDto(findReport(id))
}

/** Laporan yang sudah disetujui, dalam bentuk kejadian untuk peta. */
export const approvedAsEvents = () => listApprovedReports().map(toEventDto)

/** Ringkasan statistik laporan per status dan jenis bencana untuk dashboard moderator. */
export function statsForAdmin() {
  const byStatus = countsForAdmin()
  const total = Object.values(byStatus).reduce((sum, n) => sum + n, 0)
  const byHazard = Object.keys(HAZARDS).map((id) => ({ id, label: HAZARDS[id], count: 0 }))
  const map = new Map(byHazard.map((h) => [h.id, h]))
  for (const { hazard, n } of countReportsByHazard()) {
    const entry = map.get(hazard)
    if (entry) entry.count = n
  }
  byHazard.sort((a, b) => b.count - a.count)
  return { total, byStatus, byHazard }
}

/** Escape nilai sel CSV dan cegah CSV formula injection (=, +, -, @). */
function csvCell(value) {
  let text = String(value ?? '').replace(/\r?\n/g, ' ')
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`
  return `"${text.replace(/"/g, '""')}"`
}

/** Menghasilkan CSV UTF-8 (dengan BOM agar rapi dibuka di Excel) untuk seluruh laporan. */
export function exportReportsCsv() {
  const headers = [
    'ID',
    'Jenis',
    'Lokasi',
    'Latitude',
    'Longitude',
    'Deskripsi',
    'Nomor HP',
    'Status',
    'Tingkat Bahaya',
    'Alasan Penolakan',
    'Catatan',
    'Waktu Kirim',
    'Waktu Keputusan',
  ]
  const rows = listAllReportsForExport().map((r) =>
    [
      r.id,
      HAZARDS[r.hazard] ?? r.hazard,
      r.place,
      r.lat,
      r.lng,
      r.description,
      r.phone || '',
      r.status,
      r.severity || 'waspada',
      r.reason || '',
      r.note || '',
      r.created_at,
      r.decided_at || '',
    ]
      .map(csvCell)
      .join(','),
  )
  return '\uFEFF' + [headers.map(csvCell).join(','), ...rows].join('\r\n')
}
