import type { Hazard } from "@/lib/types";
import { BUILDINGS, CONTENT_FACTOR, DAMAGE } from "./lossData";

export type LossInput = {
  hazard: Hazard;
  building: string;
  area: string;
  damage: string;
  contents: string;
};

export type LossResult = {
  m2: number;
  isi: number;
  factor: number;
  ready: boolean;
  bMin: number;
  bMax: number;
  cMin: number;
  cMax: number;
};

/** Perhitungan murni, tanpa UI. Semua berjalan di browser. */
export function calculateLoss({ hazard, building, area, damage, contents }: LossInput): LossResult {
  const b = BUILDINGS.find((x) => x.value === building)!;
  const d = DAMAGE.find((x) => x.value === damage)!;
  const m2 = Math.max(0, Number(area) || 0);
  const isi = Math.max(0, Number(contents.replace(/\D/g, "")) || 0);
  const factor = CONTENT_FACTOR[hazard];

  return {
    m2,
    isi,
    factor,
    ready: m2 > 0,
    bMin: m2 * b.cost * d.min,
    bMax: m2 * b.cost * d.max,
    cMin: isi * d.min * factor,
    cMax: isi * Math.min(1, d.max * factor),
  };
}
