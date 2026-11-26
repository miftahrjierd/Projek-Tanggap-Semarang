import { useEffect, useState } from 'react'
import Button from '@/components/ui/Button'
import type { ReportSeverity } from '@/lib/types'
import { SEVERITY_OPTIONS } from './moderasi.constants'
import RejectForm from './RejectForm'

type Props = {
  initialSeverity?: ReportSeverity
  onApprove: (severity: ReportSeverity) => Promise<boolean>
  onReject: (reason: string, note: string) => Promise<boolean>
}

/** Bilah aksi untuk laporan menunggu. Pintasan: S setujui, T tolak (diabaikan saat mengetik). */
export default function ReportActions({ initialSeverity = 'waspada', onApprove, onReject }: Props) {
  const [severity, setSeverity] = useState<ReportSeverity>(initialSeverity)
  const [rejecting, setRejecting] = useState(false)
  const [reason, setReason] = useState('')
  const [note, setNote] = useState('')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t.closest('input, textarea, select') || e.metaKey || e.ctrlKey) return
      if (e.key === 's') onApprove(severity)
      if (e.key === 't') setRejecting(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="border-t border-line bg-surface px-4 py-3 sm:px-6 lg:px-8 lg:py-4">
      {rejecting ? (
        <RejectForm
          reason={reason}
          note={note}
          onReason={setReason}
          onNote={setNote}
          onCancel={() => setRejecting(false)}
          onSubmit={() => onReject(reason, note)}
        />
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label htmlFor="severity-select" className="text-sm font-bold text-ink-2">
              Status peta:
            </label>
            <select
              id="severity-select"
              value={severity}
              onChange={(e) => setSeverity(e.target.value as ReportSeverity)}
              className="min-h-11 rounded-input border border-line-strong bg-surface px-3 font-bold text-ink"
            >
              {SEVERITY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <Button icon="check" onClick={() => onApprove(severity)}>
            Setujui dan tampilkan di peta
          </Button>
          <Button variant="secondary" icon="close" onClick={() => setRejecting(true)}>
            Tolak
          </Button>
        </div>
      )}
    </div>
  )
}
