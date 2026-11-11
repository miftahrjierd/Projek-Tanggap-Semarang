import { distanceKm } from '../../../../shared/semarang.js'
import { notFound } from '../../utils/httpError.js'
import { toEventDto, toReportDto } from './laporan.mapper.js'
import {
  countReportsByStatus,
  findReport,
  insertReport,
  listApprovedReports,
  listRecentByHazard,
  listReportsByStatus,
  nextReportId,
  updateDecision,
} from './laporan.repository.js'
import { validateDecision, validateNewReport } from './laporan.validation.js'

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
  return { id: report.id, status: 'menunggu' }
}

export const listForAdmin = (status = 'menunggu') => listReportsByStatus(status).map(toReportDto)

export function countsForAdmin() {
  const counts = { menunggu: 0, disetujui: 0, ditolak: 0 }
  for (const { status, n } of countReportsByStatus()) counts[status] = n
  return counts
}

/** Moderator menyetujui, menolak, atau mengurungkan keputusan. */
export function decide(id, body, adminId) {
  const { status, reason, note } = validateDecision(body)
  if (!findReport(id)) throw notFound('Laporan tidak ditemukan.')

  updateDecision({
    id,
    status,
    reason: status === 'ditolak' ? reason : null,
    note: status === 'ditolak' && note ? note : null,
    decidedAt: status === 'menunggu' ? null : new Date().toISOString(),
    decidedBy: status === 'menunggu' ? null : adminId,
  })
  return toReportDto(findReport(id))
}

/** Laporan yang sudah disetujui, dalam bentuk kejadian untuk peta. */
export const approvedAsEvents = () => listApprovedReports().map(toEventDto)
