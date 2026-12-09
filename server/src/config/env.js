// Semua pembacaan variabel lingkungan ada di sini, supaya file lain tidak membaca process.env langsung.
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const serverRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..')

export const env = {
  port: Number(process.env.PORT) || 4000,
  isProduction: process.env.NODE_ENV === 'production',
  jwtSecret: process.env.JWT_SECRET || 'dev-only-secret-ganti-di-produksi',
  adminUsername: process.env.ADMIN_USERNAME || 'admin',
  adminPassword: process.env.ADMIN_PASSWORD || 'admin123',
  dbFile: process.env.DB_FILE || path.join(serverRoot, 'data', 'tanggap.db'),
  uploadDir: path.join(serverRoot, 'uploads'),
  clientDist: path.join(serverRoot, '..', 'client', 'dist'),
  llm: {
    apiKey: process.env.APP_LLM_API_KEY || '',
    baseUrl: process.env.APP_LLM_BASE_URL || 'https://generativelanguage.googleapis.com/v1beta/openai',
    model: process.env.APP_LLM_MODEL || 'gemini-flash-lite-latest',
  },
}

if (env.jwtSecret.startsWith('dev-only')) {
  console.warn('[env] PERINGATAN: JWT_SECRET masih memakai nilai bawaan. Wajib diganti di produksi!')
}
if (env.isProduction && (env.adminPassword.length < 12 || env.adminPassword.startsWith('ganti-password'))) {
  console.warn('[env] PERINGATAN: ADMIN_PASSWORD terlalu pendek atau masih bawaan. Gunakan minimal 12 karakter acak!')
}
