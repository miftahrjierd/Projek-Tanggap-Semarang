import { HttpError } from '../utils/httpError.js'

/**
 * Pembatas request sederhana di memori, per alamat IP.
 * @param {{ windowMs: number, max: number, message?: string }} options
 */
export function rateLimit({ windowMs, max, message = 'Terlalu banyak permintaan. Coba lagi sebentar.' }) {
  const hits = new Map() // ip -> { count, resetAt }

  return (req, res, next) => {
    const now = Date.now()
    const key = req.ip
    const entry = hits.get(key)
    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs })
    } else if (++entry.count > max) {
      res.setHeader('Retry-After', Math.ceil((entry.resetAt - now) / 1000))
      return next(new HttpError(429, message))
    }
    // Bersihkan entri kedaluwarsa sesekali agar memori tidak membengkak.
    if (hits.size > 5000) for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k)
    next()
  }
}
