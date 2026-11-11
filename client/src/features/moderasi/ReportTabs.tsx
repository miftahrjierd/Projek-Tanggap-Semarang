import type { ReportStatus } from '@/lib/types'
import type { ReportCounts } from './moderasi.api'
import { TABS } from './moderasi.constants'

type Props = { tab: ReportStatus; counts: ReportCounts; onChange: (tab: ReportStatus) => void }

/** Tab Menunggu / Disetujui / Ditolak dengan jumlahnya. Gaya sama dengan pilihan alasan menolak. */
export default function ReportTabs({ tab, counts, onChange }: Props) {
  return (
    <div role="group" aria-label="Status laporan" className="mt-3 flex flex-wrap gap-2">
      {TABS.map((t) => (
        <button
          key={t.id}
          type="button"
          aria-pressed={tab === t.id}
          onClick={() => onChange(t.id)}
          className={`flex min-h-11 items-center gap-2 rounded-input border px-3 ${
            tab === t.id ? 'border-primary bg-primary-tint font-bold' : 'border-line-strong'
          }`}
        >
          {t.label}
          <span className="text-ink-2">{counts[t.id]}</span>
        </button>
      ))}
    </div>
  )
}
