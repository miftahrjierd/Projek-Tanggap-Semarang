import { Router } from 'express'
import { requireAdmin } from '../../middleware/auth.js'
import { getCounts, getReports, patchReport } from './laporan.controller.js'

// Semua route di sini khusus moderator.
const router = Router()
router.use(requireAdmin)

router.get('/', getReports)
router.get('/counts', getCounts)
router.patch('/:id', patchReport)

export default router
