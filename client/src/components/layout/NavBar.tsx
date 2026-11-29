import { useState } from 'react'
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
    <Link to={to} className="flex min-h-11 items-center gap-2.5 rounded-input">
      <img
        src="/logos/tanggap.png"
        alt=""
        aria-hidden="true"
        className="size-8 shrink-0 object-contain"
      />
      <span className="font-display text-xl font-semibold tracking-tight">Tanggap</span>
      <span className="sr-only">{subtitle}</span>
    </Link>
  )
}

/** Navigasi atas responsif untuk warga (halaman selain beranda). */
export default function NavBar() {
  const { open } = useEmergency()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-[1100] border-b border-line bg-surface lg:relative">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-5 lg:gap-6">
        <Logo />
        <nav aria-label="Menu utama" className="hidden h-full md:block">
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
                      <Icon name={it.icon} size={20} className="hidden lg:block" />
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
            className="inline-flex min-h-11 items-center gap-2 rounded-input bg-surface px-3 font-bold text-awas-text hover:bg-awas-tint sm:px-4"
          >
            <Icon name="phone" size={20} />
            Darurat
          </button>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="nav-menu-ponsel"
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-input border border-line-strong px-3 text-sm font-bold text-ink md:hidden"
          >
            {menuOpen ? (
              <Icon name="close" size={20} />
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
            <span>{menuOpen ? 'Tutup' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="nav-menu-ponsel"
          aria-label="Menu utama"
          className="border-t border-line bg-surface px-4 pb-3 md:hidden"
        >
          <ul>
            {ITEMS.map((it) => (
              <li key={it.to} className="border-b border-line last:border-b-0">
                <NavLink
                  to={it.to}
                  end
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-12 items-center gap-3 text-base font-bold ${
                      isActive ? 'text-primary' : 'text-ink'
                    }`
                  }
                >
                  <Icon name={it.icon} size={20} />
                  {it.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
