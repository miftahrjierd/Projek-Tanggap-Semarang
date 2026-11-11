import type { IconName } from "@/components/icons/Icon";

export const NAV_ITEMS: { to: string; label: string; icon: IconName }[] = [
  { to: "/pantau", label: "Pantau", icon: "pantau" },
  { to: "/lapor", label: "Lapor", icon: "lapor" },
  { to: "/hitung", label: "Hitung", icon: "hitung" },
  { to: "/panduan", label: "Panduan", icon: "panduan" },
];

export const NAV_LINK = "flex items-center gap-2 rounded-input font-bold text-ink-2 hover:text-ink";
