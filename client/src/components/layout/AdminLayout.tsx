import { Link, Outlet, useNavigate } from 'react-router-dom'
import Icon from '@/components/icons/Icon'
import { useAuth } from '@/features/auth/useAuth'
import { Logo } from './NavBar'

/** Kerangka area moderator. Sengaja berbeda dari situs warga: tanpa menu warga, ada tanda "Moderator". */
export default function AdminLayout() {
  const { admin, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="flex h-screen min-w-[1100px] flex-col">
      <header className="relative z-[1100] border-b border-line bg-surface">
        <div className="flex h-16 items-center gap-4 px-5">
          <Logo to="/admin" subtitle=", area moderator" />
          <span className="inline-flex items-center gap-1.5 rounded-input bg-primary-tint px-2.5 py-1 font-bold text-primary">
            <Icon name="shield" size={18} />
            Moderator
          </span>
          <div className="ml-auto flex items-center gap-3">
            <Link to="/" className="inline-flex min-h-11 items-center px-2 text-ink-2 hover:text-ink">
              Lihat situs warga
            </Link>
            <span className="text-ink-2">{admin?.name}</span>
            <button
              type="button"
              onClick={() => {
                logout()
                navigate('/admin/masuk', { replace: true })
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-input border border-line-strong px-3 font-bold text-ink hover:bg-bg"
            >
              <Icon name="logout" size={18} />
              Keluar
            </button>
          </div>
        </div>
      </header>
      <div id="konten" className="flex min-h-0 flex-1 flex-col">
        <Outlet />
      </div>
    </div>
  )
}
