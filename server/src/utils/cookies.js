import { env } from '../config/env.js'

export const SESSION_COOKIE = 'tanggap_session'

/** Mem-parsing header Cookie menjadi object key-value sederhana. */
export function parseCookies(header = '') {
  const out = {}
  for (const part of String(header).split(';')) {
    const idx = part.indexOf('=')
    if (idx === -1) continue
    const key = part.slice(0, idx).trim()
    const val = part.slice(idx + 1).trim()
    if (key) out[key] = decodeURIComponent(val)
  }
  return out
}

/** Menyetel cookie sesi HttpOnly agar token JWT tidak bisa dibaca lewat JS (aman dari XSS). */
export function setSessionCookie(res, token, maxAgeSeconds = 8 * 3600) {
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    `Max-Age=${maxAgeSeconds}`,
  ]
  if (env.isProduction) parts.push('Secure')
  res.setHeader('Set-Cookie', parts.join('; '))
}

/** Menghapus cookie sesi saat moderator keluar. */
export function clearSessionCookie(res) {
  const parts = [`${SESSION_COOKIE}=`, 'HttpOnly', 'Path=/', 'SameSite=Lax', 'Max-Age=0']
  if (env.isProduction) parts.push('Secure')
  res.setHeader('Set-Cookie', parts.join('; '))
}
