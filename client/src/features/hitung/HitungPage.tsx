import LossForm from "./LossForm";
import LossResultPanel from "./LossResultPanel";
import useLossCalculator from "./useLossCalculator";

export default function HitungPage() {
  const c = useLossCalculator();

  return (
    <main className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto max-w-[1160px] px-4 pt-6 pb-12 sm:px-6 lg:px-8 lg:pt-10 lg:pb-16">
        <h1 className="text-2xl sm:text-[32px]">Hitung perkiraan kerugian</h1>
        <p className="mt-2 text-base text-ink-2 sm:text-lg">
          Isi data rumahmu di Kota Semarang. Hasil berubah langsung. Gunakan untuk gambaran awal,
          misalnya saat mendata kebutuhan perbaikan.
        </p>
        <div className="mt-6 sm:mt-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-12">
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
