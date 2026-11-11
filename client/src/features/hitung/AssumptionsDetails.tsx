import Icon from "@/components/icons/Icon";
import { HAZARDS } from "@/lib/constants";
import type { Hazard } from "@/lib/types";
import { rupiah } from "./formatRupiah";
import { BUILDINGS, DAMAGE } from "./lossData";

export default function AssumptionsDetails({
  hazard,
  factor,
}: {
  hazard: Hazard;
  factor: number;
}) {
  return (
    <details className="group border-t border-line">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-6 font-bold text-primary">
        Rumus dan asumsi
        <Icon name="chevronDown" size={20} className="transition-transform group-open:rotate-180" />
      </summary>
      <div className="flex flex-col gap-3 px-6 pb-5">
        <p>
          Bangunan = luas × biaya bangun per m² × persentase kerusakan.
          <br />
          Isi rumah = nilai isi × persentase kerusakan × faktor bencana.
        </p>
        <dl className="border-t border-line">
          {BUILDINGS.map((x) => (
            <div key={x.value} className="flex justify-between gap-3 border-b border-line py-2">
              <dt className="text-ink-2">{x.label}</dt>
              <dd>{rupiah(x.cost)}/m²</dd>
            </div>
          ))}
          {DAMAGE.map((x) => (
            <div key={x.value} className="flex justify-between gap-3 border-b border-line py-2">
              <dt className="text-ink-2">Rusak {x.label.toLowerCase()}</dt>
              <dd>
                {x.min * 100}–{x.max * 100}%
              </dd>
            </div>
          ))}
          <div className="flex justify-between gap-3 py-2">
            <dt className="text-ink-2">
              Faktor isi untuk {HAZARDS.find((h) => h.id === hazard)!.label.toLowerCase()}
            </dt>
            <dd>{factor.toLocaleString("id-ID")}</dd>
          </div>
        </dl>
        <p className="text-ink-2">
          Biaya per m² adalah angka contoh dan bisa berbeda di tiap kecamatan di Kota Semarang.
          Kategori kerusakan mengikuti pembagian ringan, sedang, berat yang umum dipakai pendataan
          BPBD. Untuk penilaian resmi, hubungi BPBD Kota Semarang.
        </p>
      </div>
    </details>
  );
}
