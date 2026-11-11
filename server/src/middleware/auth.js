import { verifyToken } from '../modules/auth/auth.service.js'
import { unauthorized } from '../utils/httpError.js'

/** Melindungi route khusus moderator. Token dikirim lewat header "Authorization: Bearer <token>". */
export function requireAdmin(req, res, next) {
  const header = req.headers.authorization ?? ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : ''
  const admin = token ? verifyToken(token) : null
  if (!admin) return next(unauthorized('Sesi berakhir. Silakan masuk lagi.'))
  req.admin = admin
  next()
}
