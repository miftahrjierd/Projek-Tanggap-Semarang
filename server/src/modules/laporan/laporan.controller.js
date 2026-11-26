import { removeUpload } from '../../middleware/upload.js'
import { countsForAdmin, createReport, decide, getPublicReportStatus, listForAdmin } from './laporan.service.js'

/** POST /api/reports (publik, form-data dengan foto opsional). */
export function postReport(req, res) {
  const photoFile = req.file?.filename
  try {
    res.status(201).json(createReport(req.body, photoFile))
  } catch (err) {
    removeUpload(photoFile) // data tidak valid: jangan simpan fotonya
    throw err
  }
}

/** GET /api/reports/:id (publik, untuk warga melacak status laporan). */
export const getPublicStatus = (req, res) => {
  res.json(getPublicReportStatus(req.params.id))
}

/** GET /api/admin/reports?status=menunggu */
export const getReports = (req, res) => {
  res.json(listForAdmin(req.query.status))
}

/** GET /api/admin/reports/counts */
export const getCounts = (req, res) => {
  res.json(countsForAdmin())
}

/** PATCH /api/admin/reports/:id */
export const patchReport = (req, res) => {
  res.json(decide(req.params.id, req.body, req.admin.id))
}
