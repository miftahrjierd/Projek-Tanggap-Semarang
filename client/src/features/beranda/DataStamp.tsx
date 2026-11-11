import Icon from "@/components/icons/Icon";
import { formatClock } from "@/lib/format";
import { POLL_MINUTES, type FeedView } from "./feed";

/** Satu baris "sumber · waktu pembaruan" untuk setiap blok data. */
export default function DataStamp({ view, onRefresh }: { view: FeedView; onRefresh?: () => void }) {
  const t = view.fetchedAt ? formatClock(view.fetchedAt) : null;
  let text: string;
  if (view.state === "memuat" || view.refreshing) text = "Mengambil data gempa dari BMKG…";
  else if (view.quakeUnavailable) text = "Data gempa BMKG belum bisa dimuat";
  else if (view.state === "offline") text = `Offline · data terakhir ${t}`;
  else if (view.state === "cadangan") text = `Data cadangan dari ${t} · tidak real-time`;
  else text = `Gempa: BMKG · diperbarui ${t} · dicek tiap ${POLL_MINUTES} menit`;

  return (
    <div className="flex items-center gap-2">
      <p className="flex-1 text-ink-2" aria-live="polite">
        {text}
      </p>
      {onRefresh && (
        <button
          type="button"
          onClick={onRefresh}
          disabled={view.refreshing}
          className="-mr-2 grid size-11 shrink-0 place-items-center rounded-input text-ink-2 hover:bg-bg disabled:opacity-50"
        >
          <Icon name="refresh" size={20} />
          <span className="sr-only">Muat ulang data</span>
        </button>
      )}
    </div>
  );
}
