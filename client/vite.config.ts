import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

// Backend Express berjalan di port 4000. Semua request /api dan /uploads diteruskan ke sana,
// jadi di browser frontend dan backend terlihat satu alamat (tanpa masalah CORS).
const API = process.env.API_URL || 'http://localhost:4000'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@shared': path.resolve(__dirname, '../shared'),
    },
  },
  server: {
    port: 5173,
    fs: { allow: ['..'] },
    proxy: {
      '/api': { target: API, changeOrigin: true },
      '/uploads': { target: API, changeOrigin: true },
    },
  },
  optimizeDeps: {
    include: ['leaflet', 'react-leaflet', 'react-dom/server', 'lucide-react'],
  },
})
