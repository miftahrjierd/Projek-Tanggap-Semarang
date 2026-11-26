import { Input, Select } from "@/components/ui/Field";
import { HAZARDS } from "@/lib/constants";
import type { Hazard } from "@/lib/types";
import DamageField from "./DamageField";
import { BUILDINGS } from "./lossData";

type Props = {
  hazard: Hazard;
  building: string;
  area: string;
  damage: string;
  m2: number;
  isi: number;
  onHazard: (h: Hazard) => void;
  onBuilding: (v: string) => void;
  onArea: (v: string) => void;
  onDamage: (v: string) => void;
  onContents: (v: string) => void;
};

export default function LossForm(p: Props) {
  return (
    <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          label="Jenis bencana"
          value={p.hazard}
          onChange={(e) => p.onHazard(e.target.value as Hazard)}
          options={HAZARDS.map((h) => ({ value: h.id, label: h.label }))}
        />
        <Select
          label="Jenis bangunan"
          value={p.building}
          onChange={(e) => p.onBuilding(e.target.value)}
          options={BUILDINGS}
        />
      </div>
      <Input
        label="Luas bangunan"
        hint="Perkiraan saja. Rumah tipe 36 berarti sekitar 36 m²."
        type="number"
        inputMode="numeric"
        min={1}
        value={p.area}
        onChange={(e) => p.onArea(e.target.value)}
        suffix="m²"
        className="max-w-[280px]"
        error={p.area !== "" && p.m2 === 0 ? "Isi luas lebih dari 0 m²." : undefined}
      />
      <DamageField value={p.damage} onChange={p.onDamage} />
      <Input
        label="Nilai isi rumah"
        hint="Perabot, elektronik, dan barang berharga. Kosongkan jika tidak tahu."
        inputMode="numeric"
        value={p.isi ? p.isi.toLocaleString("id-ID") : ""}
        onChange={(e) => p.onContents(e.target.value)}
        suffix="Rp"
        className="max-w-[280px]"
      />
    </form>
  );
}
