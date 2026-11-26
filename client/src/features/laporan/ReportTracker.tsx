import { useState, type FormEvent } from 'react'
import Icon from '@/components/icons/Icon'
import Button from '@/components/ui/Button'
import StatusBadge from '@/components/ui/StatusBadge'
import { formatAgo, minutesSince } from '@/lib/format'
import type { PublicReportStatus, ReportStatus } from '@/lib/types'
import { trackReport } from './laporan.api'

const STATUS_LABEL: Record<ReportStatus, { label: string; tone: string }> = {
  menunggu: { label: 'Menunggu moderasi', tone: 'bg-waspada-tint text-waspada-text' },
  disetujui: { label: 'Disetujui · tampil di peta', tone: 'bg-primary-tint text-primary' },
  selesai: { label: 'Selesai ditangani', tone: 'bg-aman-tint text-aman-text' },
  ditolak: { label: 'Ditolak', tone: 'bg-awas-tint text-awas-text' },
}

export default function ReportTracker() {
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<PublicReportStatus | null>(null)

  const check = async (e: FormEvent) => {
    e.preventDefault()
    const clean = code.trim().toUpperCase()
    if (!clean) return
    setBusy(true)
    setError('')
    try {
      setResult(await trackReport(clean))
    } catch (err) {
      setResult(null)
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const badge = result ? STATUS_LABEL[result.status] : null

  return (
    <section
      aria-labelledby="lacak-title"
      className="h-fit overflow-hidden rounded-panel border border-line bg-surface"
    >
      <div className="border-b border-line px-5 py-3.5">
        <h2 id="lacak-title" className="text-xl">
          Lacak status laporan
        </h2>
        <p className="mt-0.5 text-sm text-ink-2">Masukkan nomor laporan (mis. LP-1001).</p>
      </div>
      <form onSubmit={check} className="flex gap-2 px-5 py-4">
        <label htmlFor="kode-laporan" className="sr-only">
          Nomor laporan
        </label>
        <input
          id="kode-laporan"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="LP-1001"
          className="min-h-11 min-w-0 flex-1 rounded-input border border-line-strong bg-surface px-3 uppercase placeholder:normal-case placeholder:text-ink-2"
        />
        <Button type="submit" variant="secondary" disabled={busy || !code.trim()}>
          {busy ? 'Cek…' : 'Cek'}
        </Button>
      </form>
      {error && (
        <p role="alert" className="border-t border-line px-5 py-3 text-sm text-awas-text">
          {error}
        </p>
      )}
      {result && badge && (
        <div className="flex flex-col gap-2 border-t border-line px-5 py-4 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`inline-flex rounded-input px-2 py-0.5 font-bold ${badge.tone}`}>
              {badge.label}
            </span>
            {result.status === 'disetujui' && <StatusBadge status={result.severity} />}
          </div>
          <p className="font-bold text-ink">
            {result.title} · {result.place}
          </p>
          <p className="flex items-center gap-1.5 text-ink-2">
            <Icon name="clock" size={16} />
            Dikirim {formatAgo(minutesSince(result.createdAt))}
          </p>
          {result.status === 'ditolak' && result.reason && (
            <p className="text-awas-text">
              Alasan: {result.reason}
              {result.note ? ` (${result.note})` : ''}
            </p>
          )}
        </div>
      )}
    </section>
  )
}
