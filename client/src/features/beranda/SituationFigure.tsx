import { hazardOf } from "@/lib/constants";
import type { DisasterEvent } from "@/lib/types";

export default function SituationFigure({ e }: { e: DisasterEvent }) {
  if (e.magnitude == null && e.hazard !== "gempa") {
    return <span className="font-bold">{hazardOf(e.hazard).label}</span>;
  }
  const mag = e.magnitude ?? Number(e.facts.find((f) => f.label === "Magnitudo")?.value.replace(",", "."));
  const depth = e.depthKm ?? parseInt(e.facts.find((f) => f.label === "Kedalaman")?.value ?? "", 10);
  return (
    <>
      <span className="font-display text-xl leading-tight font-semibold tabular-nums">
        <span className="sr-only">Magnitudo </span>M{mag.toLocaleString("id-ID", { minimumFractionDigits: 1 })}
      </span>
      {!Number.isNaN(depth) && (
        <span className="text-ink-2 tabular-nums">
          <span className="sr-only">, kedalaman </span>
          {depth} km
        </span>
      )}
    </>
  );
}
