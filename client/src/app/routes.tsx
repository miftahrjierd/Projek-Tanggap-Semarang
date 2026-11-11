import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import PublicLayout from '@/components/layout/PublicLayout'
import AdminLayout from '@/components/layout/AdminLayout'
import RequireAdmin from '@/features/auth/RequireAdmin'
import LoginPage from '@/features/auth/LoginPage'
import BerandaPage from '@/features/beranda/BerandaPage'
import PanduanPage from '@/features/panduan/PanduanPage'
import HitungPage from '@/features/hitung/HitungPage'

// Halaman berpeta dimuat terpisah agar Leaflet tidak ikut terunduh di beranda.
const PantauPage = lazy(() => import('@/features/kejadian/PantauPage'))
const LaporPage = lazy(() => import('@/features/laporan/LaporPage'))
const ModerasiPage = lazy(() => import('@/features/moderasi/ModerasiPage'))

const Loading = () => <p className="p-8 text-ink-2">Memuat halaman…</p>

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        {/* Beranda punya header sendiri */}
        <Route path="/" element={<BerandaPage />} />

        {/* Situs untuk warga */}
        <Route element={<PublicLayout />}>
          <Route path="/pantau" element={<PantauPage />} />
          <Route path="/lapor" element={<LaporPage />} />
          <Route path="/hitung" element={<HitungPage />} />
          <Route path="/panduan" element={<PanduanPage />} />
        </Route>

        {/* Area moderator: terpisah dari warga, wajib login */}
        <Route path="/admin/masuk" element={<LoginPage />} />
        <Route path="/admin" element={<RequireAdmin />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Navigate to="moderasi" replace />} />
            <Route path="moderasi" element={<ModerasiPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}
