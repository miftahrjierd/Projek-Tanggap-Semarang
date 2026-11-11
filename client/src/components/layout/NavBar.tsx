import { Link, NavLink } from 'react-router-dom'
import Icon, { type IconName } from '@/components/icons/Icon'
import { useEmergency } from './EmergencyProvider'

const ITEMS: { to: string; label: string; icon: IconName }[] = [
  { to: '/', label: 'Beranda', icon: 'info' },
  { to: '/pantau', label: 'Pantau', icon: 'pantau' },
  { to: '/lapor', label: 'Lapor', icon: 'lapor' },
  { to: '/hitung', label: 'Hitung', icon: 'hitung' },
  { to: '/panduan', label: 'Panduan', icon: 'panduan' },
]

export function Logo({ to = '/', subtitle = ', pusat informasi dan respons bencana' }: { to?: string; subtitle?: string }) {
  return (
    <Link to={to} className="flex items-center gap-2.5 rounded-input">
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="4" style={{ fill: 'var(--color-primary)' }} />
        <circle cx="14" cy="14" r="7.5" stroke="#fff" strokeWidth="2.2" fill="none" />
        <circle cx="14" cy="14" r="2.75" fill="#fff" />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight">Tanggap</span>
      <span className="sr-only">{subtitle}</span>
    </Link>
  )
}

/** Navigasi atas untuk warga (halaman selain beranda). */
export default function NavBar() {
  const { open } = useEmergency()
  return (
    <header className="relative z-[1100] border-b border-line bg-surface">
      <div className="flex h-16 items-center gap-6 px-5">
        <Logo />
        <nav aria-label="Menu utama" className="h-full">
          <ul className="flex h-full items-stretch gap-1">
            {ITEMS.map((it) => (
              <li key={it.to} className="flex">
                <NavLink
                  to={it.to}
                  end
                  className={({ isActive }) =>
                    `relative flex items-center gap-2 px-2.5 font-bold focus-visible:-outline-offset-4 ${
                      isActive ? 'text-primary' : 'text-ink-2 hover:text-ink'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon name={it.icon} size={20} />
                      {it.label}
                      {isActive && (
                        <span className="absolute inset-x-2.5 bottom-0 h-[3px] rounded-t-sm bg-primary" aria-hidden />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={open}
            className="ml-1 inline-flex min-h-11 items-center gap-2 rounded-input border-2 border-awas bg-surface px-4 font-bold text-awas-text hover:bg-awas-tint"
          >
            <Icon name="phone" size={20} />
            Darurat
          </button>
        </div>
      </div>
    </header>
  )
}
