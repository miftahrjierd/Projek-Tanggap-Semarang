// Merakit Express: middleware, route per modul, file statis, penanganan galat.
import fs from 'node:fs'
import path from 'node:path'
import express from 'express'
import { env } from './config/env.js'
import { readAuthAdmin } from './middleware/auth.js'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'
import asistenRoutes from './modules/asisten/asisten.routes.js'
import authRoutes from './modules/auth/auth.routes.js'
import kejadianRoutes from './modules/kejadian/kejadian.routes.js'
import laporanAdminRoutes from './modules/laporan/laporan.admin.routes.js'
import { findReportByPhotoPath } from './modules/laporan/laporan.repository.js'
import laporanRoutes from './modules/laporan/laporan.routes.js'

const SAFE_UPLOAD_NAME = /^[a-f0-9-]+\.(jpg|png|webp)$/i

export function createApp() {
  const app = express()
  app.disable('x-powered-by')
  app.set('trust proxy', 1)
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('X-Frame-Options', 'DENY')
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
    res.setHeader('Permissions-Policy', 'camera=(), microphone=()')
    res.setHeader('X-DNS-Prefetch-Control', 'off')
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin')
    if (env.isProduction) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains')
    }
    next()
  })
  app.use(express.json({ limit: '100kb' }))

  // Foto laporan: publik hanya boleh melihat foto dari laporan berstatus "disetujui".
  // Foto laporan menunggu/ditolak/selesai hanya bisa dibuka oleh moderator yang login.
  app.get('/uploads/:file', (req, res) => {
    const file = req.params.file
    if (!SAFE_UPLOAD_NAME.test(file)) return res.status(404).end()
    const report = findReportByPhotoPath(file)
    if (!report) return res.status(404).end()
    if (report.status !== 'disetujui' && !readAuthAdmin(req)) return res.status(403).end()

    const fullPath = path.join(env.uploadDir, file)
    if (!fs.existsSync(fullPath)) return res.status(404).end()
    res.setHeader('Cache-Control', report.status === 'disetujui' ? 'public, max-age=604800' : 'private, no-store')
    return res.sendFile(fullPath)
  })

  // API publik (warga)
  app.use('/api/events', kejadianRoutes)
  app.use('/api/reports', laporanRoutes)
  app.use('/api/assistant', asistenRoutes)

  // API moderator (wajib login)
  app.use('/api/auth', authRoutes)
  app.use('/api/admin/reports', laporanAdminRoutes)

  app.use('/api', notFoundHandler)

  // Produksi: Express juga melayani hasil build frontend.
  if (fs.existsSync(env.clientDist)) {
    app.use(express.static(env.clientDist))
    app.get(/^(?!\/api|\/uploads).*/, (req, res) => res.sendFile(path.join(env.clientDist, 'index.html')))
  }

  app.use(errorHandler)
  return app
}
