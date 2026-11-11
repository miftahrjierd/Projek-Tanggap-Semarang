import type { Hazard } from "@/lib/types";

/** Isian form yang disimpan sebagai draft di perangkat. */
export type Draft = {
  hazard: Hazard | null;
  pin: [number, number] | null;
  placeName: string;
  description: string;
  phone: string;
};

/** Data laporan yang dikirim ke POST /api/reports. */
export type NewReport = {
  hazard: Hazard;
  lat: number;
  lng: number;
  place: string;
  description: string;
  phone: string;
};

export type SentState = null | "terkirim" | "antre";
