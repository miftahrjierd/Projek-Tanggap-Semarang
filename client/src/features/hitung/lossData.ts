import type { Hazard } from "@/lib/types";

export type Building = { value: string; label: string; cost: number };
export type Damage = { value: string; label: string; desc: string; min: number; max: number };

export const BUILDINGS: Building[] = [
  { value: "permanen", label: "Permanen (bata, beton)", cost: 4_000_000 },
  { value: "semi", label: "Semi permanen", cost: 2_500_000 },
  { value: "kayu", label: "Kayu atau panggung", cost: 1_800_000 },
];

export const DAMAGE: Damage[] = [
  { value: "ringan", label: "Ringan", desc: "Retak kecil, plester atau genteng lepas.", min: 0.1, max: 0.3 },
  { value: "sedang", label: "Sedang", desc: "Sebagian dinding atau atap rusak, rumah masih berdiri.", min: 0.3, max: 0.5 },
  { value: "berat", label: "Berat", desc: "Struktur utama rusak atau roboh, tidak layak huni.", min: 0.5, max: 1 },
];

// Seberapa besar isi rumah ikut rusak, relatif terhadap tingkat kerusakan bangunan.
export const CONTENT_FACTOR: Record<Hazard, number> = {
  banjir: 1,
  kebakaran: 1,
  longsor: 0.8,
  erupsi: 0.6,
  gempa: 0.5,
  angin: 0.3,
};
