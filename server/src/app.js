// Merakit Express: middleware, route per modul, file statis, penanganan galat.
import fs from 'node:fs'
import path from 'node:path'
import express from 'express'
import { env } from './config/env.js'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'
import asistenRoutes from './modules/asisten/asisten.routes.js'
import authRoutes from './modules/auth/auth.routes.js'
import kejadianRoutes from './modules/kejadian/kejadian.routes.js'
import laporanAdminRoutes from './modules/laporan/laporan.admin.routes.js'
import laporanRoutes from './modules/laporan/laporan.routes.js'

export function createApp() {
  const app = express()
  app.set('trust proxy', 1)
  app.use(express.json({ limit: '100kb' }))

  // Foto laporan
  app.use('/uploads', express.static(env.uploadDir, { maxAge: '7d', index: false }))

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
