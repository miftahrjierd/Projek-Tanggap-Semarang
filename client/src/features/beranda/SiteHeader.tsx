import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "@/components/icons/Icon";
import { Logo } from "@/components/layout/NavBar";
import { useEmergency } from "@/components/layout/EmergencyProvider";
import MobileMenu from "./MobileMenu";
import { NAV_ITEMS, NAV_LINK } from "./navItems";

/** Header responsif untuk landing. Tombol Darurat selalu terlihat (header menempel). */
export default function SiteHeader() {
  const { open: openEmergency } = useEmergency();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[1100] border-b border-line bg-surface">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-4 px-4 sm:px-6 lg:gap-6 lg:px-8">
        <Logo />
        <nav aria-label="Menu utama" className="hidden md:block">
          <ul className="flex gap-1">
            {NAV_ITEMS.map((it) => (
              <li key={it.to}>
                <Link to={it.to} className={`${NAV_LINK} min-h-11 px-2.5 lg:px-3`}>
                  <Icon name={it.icon} size={20} className="hidden lg:block" />
                  {it.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={openEmergency}
            className="inline-flex min-h-11 items-center gap-2 rounded-input border-2 border-awas bg-surface px-3 font-bold text-awas-text hover:bg-awas-tint sm:px-4"
          >
            <Icon name="phone" size={20} />
            Darurat
          </button>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-ponsel"
            onClick={() => setOpen((o) => !o)}
            className="grid size-11 place-items-center rounded-input border border-line-strong text-ink md:hidden"
          >
            {open ? (
              <Icon name="close" size={22} />
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
            <span className="sr-only">{open ? "Tutup menu" : "Buka menu"}</span>
          </button>
        </div>
      </div>
      {open && <MobileMenu onClose={() => setOpen(false)} />}
    </header>
  );
}
