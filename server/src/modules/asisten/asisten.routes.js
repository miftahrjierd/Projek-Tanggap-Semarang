import { Router } from 'express'
import { rateLimit } from '../../middleware/rateLimit.js'
import { getStatus, postAnswer, postStream } from './asisten.controller.js'

const router = Router()

// Melindungi kuota AI: 20 pertanyaan per 5 menit per alamat IP.
const askLimit = rateLimit({
  windowMs: 5 * 60_000,
  max: 20,
  message: 'Terlalu banyak pertanyaan. Tunggu beberapa menit, atau telepon 112 bila darurat.',
})

router.get('/', getStatus)
router.post('/', askLimit, postAnswer)
router.post('/stream', askLimit, postStream)

export default router
