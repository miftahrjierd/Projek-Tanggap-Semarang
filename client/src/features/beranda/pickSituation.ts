import type { DisasterEvent } from "@/lib/types";

const SEVERITY = { awas: 0, siaga: 1, waspada: 2, aman: 3 };

/** Kejadian 72 jam terakhir, diurutkan dari status tertinggi lalu yang terbaru. */
export default function pickSituation(events: DisasterEvent[], n = 5) {
  const recent = events.filter((e) => e.minutesAgo <= 72 * 60);
  const pool = recent.length >= 3 ? recent : events;
  return [...pool]
    .sort((a, b) => SEVERITY[a.status] - SEVERITY[b.status] || a.minutesAgo - b.minutesAgo)
    .slice(0, n);
}
