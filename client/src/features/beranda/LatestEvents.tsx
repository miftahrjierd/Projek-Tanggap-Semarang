import { Link, useNavigate } from "react-router-dom";
import ListRow from "@/components/ui/ListRow";
import StatusBadge from "@/components/ui/StatusBadge";
import { hazardOf } from "@/lib/constants";
import { formatAgo, formatWhen } from "@/lib/format";
import type { DisasterEvent } from "@/lib/types";
import DataStamp from "./DataStamp";
import type { FeedView } from "./feed";

export default function LatestEvents({ view, events }: { view: FeedView; events: DisasterEvent[] }) {
  const navigate = useNavigate();
  const latest = events.slice(0, 10);
  const showLatest = view.state !== "memuat" && latest.length > 0;

  return (
    <section aria-labelledby="terbaru-title" className="border-t border-line py-12 lg:py-16">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="terbaru-title" className="text-[28px]">
            Kejadian terbaru
          </h2>
          <DataStamp view={view} />
        </div>
      </div>
      {showLatest ? (
        <>
          <ul className="mt-4 border-y border-line">
            {latest.map((e) => (
              <ListRow
                key={e.id}
                icon={hazardOf(e.hazard).icon}
                title={e.region ? `${e.place}, ${e.region}` : e.place}
                meta={
                  <>
                    {e.title} · {e.time ? formatWhen(new Date(e.time)) + " · " : ""}
                    {formatAgo(e.minutesAgo)} · {e.source}
                    {e.sample ? " · data contoh" : ""}
                  </>
                }
                trailing={<StatusBadge status={e.status} />}
                isNew={e.isNew}
                onSelect={() => navigate(`/pantau?id=${encodeURIComponent(e.id)}`)}
              />
            ))}
          </ul>
          <Link
            to="/pantau"
            className="mt-2 inline-flex min-h-11 items-center font-bold text-primary underline-offset-4 hover:underline"
          >
            Lihat semuanya di peta
          </Link>
        </>
      ) : (
        <p className="mt-4 text-ink-2">
          {view.state === "memuat"
            ? "Memuat kejadian terbaru…"
            : "Belum ada laporan terverifikasi di Kota Semarang. Kirim laporan jika kamu melihat kejadian."}
        </p>
      )}
    </section>
  );
}
