import { Router } from 'express'
import { rateLimit } from '../../middleware/rateLimit.js'
import { subscribeChannel } from '../../utils/realtime.js'
import { getEvents } from './kejadian.controller.js'

const router = Router()

// Batas longgar untuk publik (120 req/menit per IP), mencegah spam flood.
const eventsLimit = rateLimit({
  windowMs: 60_000,
  max: 120,
  message: 'Terlalu banyak permintaan data kejadian. Coba lagi sebentar.',
})

router.get('/', eventsLimit, getEvents)
router.get('/stream', (req, res) => subscribeChannel('public', req, res))

export default router
