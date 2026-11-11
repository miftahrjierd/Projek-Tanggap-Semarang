import LossForm from "./LossForm";
import LossResultPanel from "./LossResultPanel";
import useLossCalculator from "./useLossCalculator";

export default function HitungPage() {
  const c = useLossCalculator();

  return (
    <main className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto max-w-[1160px] px-8 pt-10 pb-16">
        <h1 className="text-[32px]">Hitung perkiraan kerugian</h1>
        <p className="mt-2 text-lg text-ink-2">
          Isi data rumahmu di Kota Semarang. Hasil berubah langsung. Gunakan untuk gambaran awal,
          misalnya saat mendata kebutuhan perbaikan.
        </p>
        <div className="mt-8">
          <div className="grid grid-cols-[minmax(0,1fr)_420px] items-start gap-12">
            <LossForm
              hazard={c.hazard}
              building={c.building}
              area={c.area}
              damage={c.damage}
              m2={c.result.m2}
              isi={c.result.isi}
              onHazard={c.setHazard}
              onBuilding={c.setBuilding}
              onArea={c.setArea}
              onDamage={c.setDamage}
              onContents={c.setContents}
            />
            <LossResultPanel hazard={c.hazard} result={c.result} />
          </div>
        </div>
      </div>
    </main>
  );
}
