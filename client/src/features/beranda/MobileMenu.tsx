import { Link } from "react-router-dom";
import Icon from "@/components/icons/Icon";
import { NAV_ITEMS, NAV_LINK } from "./navItems";

export default function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <nav id="menu-ponsel" aria-label="Menu utama" className="border-t border-line px-4 pb-3 sm:px-6 md:hidden">
      <ul>
        {NAV_ITEMS.map((it) => (
          <li key={it.to} className="border-b border-line last:border-b-0">
            <Link to={it.to} onClick={onClose} className={`${NAV_LINK} min-h-12 text-base text-ink`}>
              <Icon name={it.icon} size={20} className="text-ink-2" />
              {it.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
