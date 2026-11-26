import { verifyToken } from '../modules/auth/auth.service.js'
import { parseCookies, SESSION_COOKIE } from '../utils/cookies.js'
import { unauthorized } from '../utils/httpError.js'

/** Mengambil token dari cookie HttpOnly terlebih dahulu, lalu fallback ke header Authorization Bearer. */
export function extractAuthToken(req) {
  const cookies = parseCookies(req.headers.cookie)
  if (cookies[SESSION_COOKIE]) return cookies[SESSION_COOKIE]
  const header = req.headers.authorization ?? ''
  return header.startsWith('Bearer ') ? header.slice(7) : ''
}

/** Mengembalikan data admin bila request terautentikasi, selain itu null. */
export function readAuthAdmin(req) {
  const token = extractAuthToken(req)
  return token ? verifyToken(token) : null
}

/** Melindungi route khusus moderator. */
export function requireAdmin(req, res, next) {
  const token = extractAuthToken(req)
  const admin = token ? verifyToken(token) : null
  if (!admin) return next(unauthorized('Sesi berakhir. Silakan masuk lagi.'))
  req.admin = admin
  req.authToken = token
  next()
}
