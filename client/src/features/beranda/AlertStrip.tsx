import Icon from "@/components/icons/Icon";
import { STATUS_META } from "@/components/ui/StatusBadge";
import { formatAgo } from "@/lib/format";
import type { DisasterEvent } from "@/lib/types";

const ORDER = { awas: 0, siaga: 1, waspada: 2, aman: 3 };

/** Hanya dirender bila ada peringatan aktif (Siaga atau Awas). */
export default function AlertStrip({
  events,
  onShow,
}: {
  events: DisasterEvent[];
  onShow: (id: string) => void;
}) {
  const active = events
    .filter((e) => e.status === "awas" || e.status === "siaga")
    .sort((a, b) => ORDER[a.status] - ORDER[b.status]);
  if (active.length === 0) return null;
  const top = active[0];
  const m = STATUS_META[top.status];
  const fact = top.facts[0];

  return (
    <section
      aria-label="Peringatan aktif"
      className={`relative flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-line ${m.tint} py-2.5 pr-4 pl-6 sm:pr-6 sm:pl-7 lg:flex-nowrap`}
    >
      <span className={`absolute inset-y-0 left-0 w-1.5 ${m.fill}`} aria-hidden />
      <span className={`flex items-center gap-1.5 font-bold ${m.text}`}>
        <Icon name={top.status} size={20} />
        {m.label}
      </span>
      <p className="min-w-0 max-w-none basis-full lg:flex-1 lg:basis-auto lg:truncate">
        <span className="font-bold">
          {top.title} di {top.place}.
        </span>{" "}
        {fact && `${fact.label} ${fact.value.toLowerCase()}.`}{" "}
        <span className="text-ink-2">
          {top.source} · {formatAgo(top.minutesAgo)}
          {top.sample && " · data contoh"}
        </span>
      </p>
      {active.length > 1 && (
        <span className="shrink-0 text-ink-2 max-lg:order-last">+{active.length - 1} peringatan lain</span>
      )}
      <button
        type="button"
        onClick={() => onShow(top.id)}
        className="min-h-11 shrink-0 rounded-input font-bold text-primary underline-offset-4 hover:underline max-lg:-ml-0 max-lg:order-1 lg:px-3"
      >
        Lihat di peta
      </button>
    </section>
  );
}
