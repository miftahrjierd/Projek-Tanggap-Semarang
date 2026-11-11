import type { Ref } from "react";

export const STEPS = ["Jenis kejadian", "Lokasi", "Deskripsi"];

/** Judul langkah + bilah kemajuan. Judul menerima fokus saat langkah berganti. */
export default function Stepper({
  step,
  headingRef,
}: {
  step: number;
  headingRef: Ref<HTMLHeadingElement>;
}) {
  return (
    <div>
      <p className="text-ink-2">
        Langkah {step + 1} dari {STEPS.length}
      </p>
      <h2 ref={headingRef} tabIndex={-1} className="mt-0.5 text-2xl outline-none">
        {STEPS[step]}
      </h2>
      <div className="mt-3 grid grid-cols-3 gap-1.5" aria-hidden>
        {STEPS.map((s, i) => (
          <span key={s} className={`h-1 rounded-full ${i <= step ? "bg-primary" : "bg-line"}`} />
        ))}
      </div>
    </div>
  );
}
