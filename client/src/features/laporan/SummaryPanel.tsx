import Icon from "@/components/icons/Icon";
import { hazardOf } from "@/lib/constants";
import { formatClock } from "@/lib/format";
import type { Draft } from "./laporan.types";

function SummaryRow({
  label,
  value,
  onEdit,
}: {
  label: string;
  value: string | null;
  onEdit: () => void;
}) {
  return (
    <div className="flex items-start gap-3 border-b border-line px-5 py-3 last:border-b-0">
      <div className="min-w-0 flex-1">
        <dt className="text-ink-2">{label}</dt>
        <dd className={`break-words [overflow-wrap:anywhere] ${value ? "" : "text-ink-2"}`}>
          {value ?? "Belum diisi"}
        </dd>
      </div>
      {value && (
        <button
          type="button"
          onClick={onEdit}
          className="min-h-11 shrink-0 rounded-input px-2 font-bold text-primary hover:underline"
        >
          Ubah<span className="sr-only"> {label.toLowerCase()}</span>
        </button>
      )}
    </div>
  );
}

type Props = {
  draft: Draft;
  savedAt: Date | null;
  online: boolean;
  onEdit: (step: number) => void;
};

export default function SummaryPanel({ draft, savedAt, online, onEdit }: Props) {
  const { description } = draft;
  return (
    <aside aria-label="Ringkasan laporan" className="h-fit rounded-panel border border-line bg-surface">
      <h2 className="border-b border-line px-5 py-3.5 text-xl">Ringkasan</h2>
      <dl>
        <SummaryRow
          label="Jenis"
          value={draft.hazard ? hazardOf(draft.hazard).label : null}
          onEdit={() => onEdit(0)}
        />
        <SummaryRow label="Lokasi" value={draft.pin ? draft.placeName : null} onEdit={() => onEdit(1)} />
        <SummaryRow
          label="Deskripsi"
          value={description ? `${description.slice(0, 60)}${description.length > 60 ? "…" : ""}` : null}
          onEdit={() => onEdit(2)}
        />
      </dl>
      <div className="border-t border-line px-5 py-3.5">
        {online ? (
          <p className="flex gap-2 text-ink-2" aria-live="polite">
            <Icon name="check" size={20} className="mt-0.5 shrink-0" />
            {savedAt
              ? `Draft tersimpan otomatis · ${formatClock(savedAt)}`
              : "Draft tersimpan otomatis saat kamu mengisi."}
          </p>
        ) : (
          <p className="flex gap-2 text-waspada-text">
            <Icon name="offline" size={20} className="mt-0.5 shrink-0" />
            Offline. Laporan disimpan dan dikirim saat koneksi kembali.
          </p>
        )}
      </div>
    </aside>
  );
}
