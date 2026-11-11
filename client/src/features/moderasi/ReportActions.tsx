import { useEffect, useState } from 'react'
import Button from '@/components/ui/Button'
import RejectForm from './RejectForm'

type Props = {
  onApprove: () => Promise<boolean>
  onReject: (reason: string, note: string) => Promise<boolean>
}

/** Bilah aksi untuk laporan menunggu. Pintasan: S setujui, T tolak (diabaikan saat mengetik). */
export default function ReportActions({ onApprove, onReject }: Props) {
  const [rejecting, setRejecting] = useState(false)
  const [reason, setReason] = useState('')
  const [note, setNote] = useState('')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t.closest('input, textarea, select') || e.metaKey || e.ctrlKey) return
      if (e.key === 's') onApprove()
      if (e.key === 't') setRejecting(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="border-t border-line bg-surface px-8 py-4">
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
        <div className="flex gap-3">
          <Button icon="check" onClick={onApprove}>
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
