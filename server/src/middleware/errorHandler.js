import multer from 'multer'
import { HttpError } from '../utils/httpError.js'

/** Galat apa pun dijawab dengan JSON { error: "pesan" }, bukan halaman HTML. */
export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err)
  if (err instanceof HttpError) return res.status(err.status).json({ error: err.message })
  if (err instanceof multer.MulterError) {
    const message = err.code === 'LIMIT_FILE_SIZE' ? 'Ukuran foto maksimal 5 MB.' : 'Unggahan foto tidak valid.'
    return res.status(400).json({ error: message })
  }
  if (err?.type === 'entity.parse.failed') return res.status(400).json({ error: 'Format data tidak valid.' })
  console.error('[server]', err)
  res.status(500).json({ error: 'Terjadi galat di server. Coba lagi beberapa saat.' })
}

export function notFoundHandler(req, res) {
  res.status(404).json({ error: 'Alamat tidak ditemukan.' })
}
