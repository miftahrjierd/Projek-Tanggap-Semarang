import { Router } from 'express'
import { rateLimit } from '../../middleware/rateLimit.js'
import { uploadPhoto } from '../../middleware/upload.js'
import { postReport } from './laporan.controller.js'

const router = Router()

// Maksimal 10 laporan per jam per alamat IP, mencegah spam.
const reportLimit = rateLimit({
  windowMs: 3600_000,
  max: 10,
  message: 'Kamu sudah mengirim banyak laporan. Coba lagi satu jam lagi.',
})

router.post('/', reportLimit, uploadPhoto, postReport)

export default router
