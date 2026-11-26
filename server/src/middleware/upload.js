import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import multer from 'multer'
import { env } from '../config/env.js'
import { badRequest } from '../utils/httpError.js'

fs.mkdirSync(env.uploadDir, { recursive: true })

const EXTENSIONS = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' }

/** Mengecek magic bytes file agar file non-gambar yang memalsukan MIME ditolak. */
function isValidImageFile(filePath) {
  const fd = fs.openSync(filePath, 'r')
  try {
    const buf = Buffer.alloc(12)
    const bytesRead = fs.readSync(fd, buf, 0, 12, 0)
    if (bytesRead < 12) return false
    const isJpeg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff
    const isPng = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47
    const isWebp = buf.subarray(0, 4).toString('ascii') === 'RIFF' && buf.subarray(8, 12).toString('ascii') === 'WEBP'
    return isJpeg || isPng || isWebp
  } finally {
    fs.closeSync(fd)
  }
}

const rawUpload = multer({
  storage: multer.diskStorage({
    destination: env.uploadDir,
    filename: (req, file, cb) => cb(null, crypto.randomUUID() + EXTENSIONS[file.mimetype]),
  }),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) =>
    EXTENSIONS[file.mimetype] ? cb(null, true) : cb(badRequest('Foto harus berformat JPG, PNG, atau WebP.')),
}).single('photo')

/** Menerima satu foto di field "photo": JPG, PNG, atau WebP, maksimal 5 MB + cek magic bytes. */
export function uploadPhoto(req, res, next) {
  rawUpload(req, res, (err) => {
    if (err) return next(err)
    if (req.file && !isValidImageFile(req.file.path)) {
      removeUpload(req.file.filename)
      return next(badRequest('File foto rusak atau bukan gambar JPG, PNG, maupun WebP yang valid.'))
    }
    next()
  })
}

export const removeUpload = (fileName) => fileName && fs.rmSync(path.join(env.uploadDir, fileName), { force: true })
