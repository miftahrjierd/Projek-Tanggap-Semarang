// Semua query SQL untuk tabel reports ada di file ini.
import { db } from '../../db/connection.js'

const MAX_LIST_ROWS = 200

export const nextReportId = () => {
  const { n } = db.prepare("SELECT COALESCE(MAX(CAST(SUBSTR(id, 4) AS INTEGER)), 1000) AS n FROM reports").get()
  return `LP-${n + 1}`
}

export function insertReport(r) {
  db.prepare(
    `INSERT INTO reports (id, hazard, lat, lng, place, description, phone, photo_path, similar, created_at)
     VALUES (@id, @hazard, @lat, @lng, @place, @description, @phone, @photoPath, @similar, @createdAt)`,
  ).run(r)
}

export const findReport = (id) => db.prepare('SELECT * FROM reports WHERE id = ?').get(id)

export const findReportByPhotoPath = (photoPath) =>
  db.prepare('SELECT id, status FROM reports WHERE photo_path = ?').get(photoPath)

export const listReportsByStatus = (status) =>
  db.prepare('SELECT * FROM reports WHERE status = ? ORDER BY created_at DESC LIMIT ?').all(status, MAX_LIST_ROWS)

export const countReportsByStatus = () =>
  db.prepare('SELECT status, COUNT(*) AS n FROM reports GROUP BY status').all()

export const countReportsByHazard = () =>
  db.prepare('SELECT hazard, COUNT(*) AS n FROM reports GROUP BY hazard ORDER BY n DESC').all()

export const listAllReportsForExport = () =>
  db.prepare('SELECT * FROM reports ORDER BY created_at DESC LIMIT 2000').all()

/** Laporan sejenis dalam 24 jam terakhir, dipakai menghitung "laporan serupa". */
export const listRecentByHazard = (hazard, sinceIso) =>
  db.prepare('SELECT lat, lng FROM reports WHERE hazard = ? AND created_at >= ?').all(hazard, sinceIso)

export const listApprovedReports = () =>
  db
    .prepare("SELECT * FROM reports WHERE status = 'disetujui' ORDER BY decided_at DESC LIMIT ?")
    .all(MAX_LIST_ROWS)

export function updateDecision({ id, status, severity, reason, note, decidedAt, decidedBy }) {
  db.prepare(
    `UPDATE reports
     SET status = @status,
         severity = COALESCE(@severity, severity),
         reason = @reason,
         note = @note,
         decided_at = @decidedAt,
         decided_by = @decidedBy
     WHERE id = @id`,
  ).run({ id, status, severity: severity ?? null, reason, note, decidedAt, decidedBy })
}
