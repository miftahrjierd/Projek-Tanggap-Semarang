import Icon from "@/components/icons/Icon";
import type { Hazard } from "@/lib/types";
import AssumptionsDetails from "./AssumptionsDetails";
import type { LossResult } from "./calculateLoss";
import { range } from "./formatRupiah";

export default function LossResultPanel({
  hazard,
  result: r,
}: {
  hazard: Hazard;
  result: LossResult;
}) {
  return (
    <aside aria-label="Hasil perhitungan" className="sticky top-6 rounded-panel border border-line bg-surface">
      <div className="px-6 pt-5 pb-5">
        <h2 className="text-xl">Perkiraan kerugian</h2>
        <p className="mt-2 font-display text-[32px] leading-tight font-semibold" aria-live="polite">
          {r.ready ? range(r.bMin + r.cMin, r.bMax + r.cMax) : "—"}
        </p>
        <p className="mt-2 flex items-start gap-2 text-ink-2">
          <Icon name="info" size={20} className="mt-0.5 shrink-0" />
          Perkiraan kasar, bukan penilaian resmi.
        </p>
      </div>
      <dl className="border-t border-line px-6">
        <div className="flex justify-between gap-4 border-b border-line py-3">
          <dt className="text-ink-2">Bangunan</dt>
          <dd className="text-right">{r.ready ? range(r.bMin, r.bMax) : "—"}</dd>
        </div>
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-ink-2">Isi rumah</dt>
          <dd className="text-right">{r.isi ? range(r.cMin, r.cMax) : "Tidak dihitung"}</dd>
        </div>
      </dl>
      <AssumptionsDetails hazard={hazard} factor={r.factor} />
    </aside>
  );
}
