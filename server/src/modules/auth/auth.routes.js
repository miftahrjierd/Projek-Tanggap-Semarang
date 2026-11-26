import { Router } from 'express'
import { requireAdmin } from '../../middleware/auth.js'
import { rateLimit } from '../../middleware/rateLimit.js'
import {
  deleteAdmin,
  getAdmins,
  getMe,
  postAdmin,
  postChangePassword,
  postLogin,
  postLogout,
} from './auth.controller.js'

const router = Router()

// Maksimal 10 percobaan masuk per 15 menit per alamat IP.
const loginLimit = rateLimit({
  windowMs: 15 * 60_000,
  max: 10,
  message: 'Terlalu banyak percobaan masuk. Coba lagi dalam 15 menit.',
})

router.post('/login', loginLimit, postLogin)
router.post('/logout', requireAdmin, postLogout)
router.post('/password', requireAdmin, postChangePassword)
router.get('/me', requireAdmin, getMe)
router.get('/admins', requireAdmin, getAdmins)
router.post('/admins', requireAdmin, postAdmin)
router.delete('/admins/:id', requireAdmin, deleteAdmin)

export default router
