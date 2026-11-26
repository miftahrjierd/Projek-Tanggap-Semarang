import { useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import Icon from '@/components/icons/Icon'
import { useAuth } from '@/features/auth/useAuth'
import AdminAccountDialog from '@/features/moderasi/AdminAccountDialog'
import { Logo } from './NavBar'

/** Kerangka area moderator. Responsif di layar kecil maupun desktop. */
export default function AdminLayout() {
  const { admin, logout } = useAuth()
  const navigate = useNavigate()
  const [accountOpen, setAccountOpen] = useState(false)

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip lg:h-dvh">
      <header className="sticky top-0 z-[1100] border-b border-line bg-surface lg:relative">
        <div className="flex min-h-16 flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2 sm:px-5">
          <Logo to="/admin" subtitle=", area moderator" />
          <span className="inline-flex items-center gap-1.5 rounded-input bg-primary-tint px-2.5 py-1 text-sm font-bold text-primary">
            <Icon name="shield" size={16} />
            Moderator
          </span>
          <div className="ml-auto flex flex-wrap items-center gap-2 sm:gap-3">
            <Link
              to="/"
              className="hidden min-h-11 items-center px-2 text-ink-2 hover:text-ink md:inline-flex"
            >
              Lihat situs warga
            </Link>
            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              className="inline-flex min-h-11 items-center gap-2 rounded-input px-2.5 text-sm font-bold text-ink-2 hover:bg-bg hover:text-ink sm:px-3"
            >
              <Icon name="users" size={18} />
              <span className="hidden sm:inline">{admin?.name} ·</span> Panel &amp; Statistik
            </button>
            <button
              type="button"
              onClick={async () => {
                await logout()
                navigate('/admin/masuk', { replace: true })
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-input border border-line-strong px-3 text-sm font-bold text-ink hover:bg-bg"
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
      <AdminAccountDialog open={accountOpen} onClose={() => setAccountOpen(false)} />
    </div>
  )
}
