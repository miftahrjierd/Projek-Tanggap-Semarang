import { Router } from 'express'
import { requireAdmin } from '../../middleware/auth.js'
import { subscribeChannel } from '../../utils/realtime.js'
import { listAuditLogs } from '../auth/auth.repository.js'
import { getCounts, getReports, patchReport } from './laporan.controller.js'
import { exportReportsCsv, statsForAdmin } from './laporan.service.js'

// Semua route di sini khusus moderator.
const router = Router()
router.use(requireAdmin)

router.get('/', getReports)
router.get('/counts', getCounts)
router.get('/stats', (req, res) => res.json(statsForAdmin()))
router.get('/export', (req, res) => {
  res.setHeader('Content-Type', 'text/csv; charset=utf-8')
  res.setHeader('Content-Disposition', 'attachment; filename="laporan-tanggap-semarang.csv"')
  res.send(exportReportsCsv())
})
router.get('/audit', (req, res) => res.json(listAuditLogs(50)))
router.get('/stream', (req, res) => subscribeChannel('admin', req, res))
router.patch('/:id', patchReport)

export default router
