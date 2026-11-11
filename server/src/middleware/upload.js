import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import multer from 'multer'
import { env } from '../config/env.js'
import { badRequest } from '../utils/httpError.js'

fs.mkdirSync(env.uploadDir, { recursive: true })

const EXTENSIONS = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' }

/** Menerima satu foto di field "photo": JPG, PNG, atau WebP, maksimal 5 MB. */
export const uploadPhoto = multer({
  storage: multer.diskStorage({
    destination: env.uploadDir,
    filename: (req, file, cb) => cb(null, crypto.randomUUID() + EXTENSIONS[file.mimetype]),
  }),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) =>
    EXTENSIONS[file.mimetype] ? cb(null, true) : cb(badRequest('Foto harus berformat JPG, PNG, atau WebP.')),
}).single('photo')

export const removeUpload = (fileName) => fileName && fs.rmSync(path.join(env.uploadDir, fileName), { force: true })
