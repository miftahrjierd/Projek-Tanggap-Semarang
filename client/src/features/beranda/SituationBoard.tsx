import { Link, useNavigate } from "react-router-dom";
import Button from "@/components/ui/Button";
import type { DisasterEvent } from "@/lib/types";
import DataStamp from "./DataStamp";
import FeedNotices from "./FeedNotices";
import type { FeedView } from "./feed";
import pickSituation from "./pickSituation";
import SituationRow from "./SituationRow";
import SituationSkeleton from "./SituationSkeleton";

export default function SituationBoard({
  view,
  events,
  onRefresh,
}: {
  view: FeedView;
  events: DisasterEvent[];
  onRefresh: () => void;
}) {
  const navigate = useNavigate();
  const rows = pickSituation(events);

  return (
    <section aria-labelledby="situasi-title" className="rounded-panel border border-line bg-surface">
      <div className="border-b border-line px-4 pt-4 pb-2 sm:px-5">
        <h2 id="situasi-title" className="text-2xl">
          Situasi terkini
        </h2>
        <p className="text-ink-2">72 jam terakhir, diurutkan dari status tertinggi.</p>
        <DataStamp view={view} onRefresh={onRefresh} />
      </div>

      <FeedNotices view={view} onRefresh={onRefresh} />

      {view.state === "memuat" && rows.length === 0 ? (
        <SituationSkeleton />
      ) : rows.length === 0 ? (
        <div className="px-5 py-8">
          <p className="font-bold">Belum ada kejadian tercatat di Kota Semarang.</p>
          <p className="mt-1 text-ink-2">Kirim laporan jika kamu melihat kejadian.</p>
          <Button variant="secondary" icon="lapor" className="mt-4" onClick={() => navigate("/lapor")}>
            Kirim laporan
          </Button>
        </div>
      ) : (
        <ul className="mt-1 divide-y divide-slate-200 border-y border-slate-200">
          {rows.map((e) => (
            <SituationRow key={e.id} e={e} />
          ))}
        </ul>
      )}

      {rows.length > 0 && (
        <div className="border-t border-line px-4 py-1 sm:px-5">
          <Link
            to="/pantau"
            className="inline-flex min-h-11 items-center font-bold text-primary underline-offset-4 hover:underline"
          >
            Lihat semua kejadian di peta
          </Link>
        </div>
      )}
    </section>
  );
}
