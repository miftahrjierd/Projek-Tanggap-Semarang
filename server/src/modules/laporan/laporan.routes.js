import { Router } from 'express'
import { rateLimit } from '../../middleware/rateLimit.js'
import { uploadPhoto } from '../../middleware/upload.js'
import { getPublicStatus, postReport } from './laporan.controller.js'

const router = Router()

// Maksimal 10 laporan per jam per alamat IP, mencegah spam.
const reportLimit = rateLimit({
  windowMs: 3600_000,
  max: 10,
  message: 'Kamu sudah mengirim banyak laporan. Coba lagi satu jam lagi.',
})

// Maksimal 30 cek status per 10 menit per IP, mencegah enumerasi massal.
const lookupLimit = rateLimit({
  windowMs: 600_000,
  max: 30,
  message: 'Terlalu banyak permintaan cek status. Coba lagi beberapa menit lagi.',
})

router.post('/', reportLimit, uploadPhoto, postReport)
router.get('/:id', lookupLimit, getPublicStatus)

export default router
