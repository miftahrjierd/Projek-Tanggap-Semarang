import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from './useAuth'

/** Pintu masuk area moderator: belum login diarahkan ke halaman masuk. */
export default function RequireAdmin() {
  const { admin, checking } = useAuth()
  if (checking) return <p className="p-8 text-ink-2">Memeriksa sesi…</p>
  if (!admin) return <Navigate to="/admin/masuk" replace />
  return <Outlet />
}
