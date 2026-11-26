import { useNavigate } from 'react-router-dom'
import Button from '@/components/ui/Button'
import StatusBadge from '@/components/ui/StatusBadge'
import Icon from '@/components/icons/Icon'
import { hazardOf } from '@/lib/constants'
import { formatAgo } from '@/lib/format'
import type { DisasterEvent } from '@/lib/types'

const row = 'grid grid-cols-[110px_minmax(0,1fr)] gap-3 border-b border-line py-2.5 sm:grid-cols-[150px_minmax(0,1fr)]'

export default function EventDetail({
  event: e,
  onBack,
}: {
  event: DisasterEvent
  onBack: () => void
}) {
  const navigate = useNavigate()
  const hazard = hazardOf(e.hazard)
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="border-b border-line px-3 py-2">
        <Button variant="quiet" icon="back" onClick={onBack}>
          Kembali ke daftar
        </Button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
        <div className="flex items-center gap-2 text-ink-2">
          <Icon name={hazard.icon} size={20} />
          {hazard.label}
        </div>
        <h1 className="mt-1 text-[28px]">{e.title}</h1>
        <p className="mt-1 text-lg">{e.region ? `${e.place}, ${e.region}` : e.place}</p>
        <div className="mt-3">
          <StatusBadge status={e.status} size="lg" />
        </div>

        {e.photoUrl && (
          <img
            src={e.photoUrl}
            alt={`Foto laporan: ${e.title} di ${e.place}`}
            className="mt-4 max-h-64 w-full rounded-panel border border-line object-cover"
          />
        )}

        <dl className="mt-5 border-t border-line">
          {e.facts.map((f) => (
            <div key={f.label} className={row}>
              <dt className="text-ink-2">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
          <div className={row}>
            <dt className="text-ink-2">Waktu</dt>
            <dd>{formatAgo(e.minutesAgo)}</dd>
          </div>
          <div className={row}>
            <dt className="text-ink-2">Sumber</dt>
            <dd>
              {e.source}
              {e.sample && <span className="text-ink-2"> (data contoh, tidak real-time)</span>}
            </dd>
          </div>
        </dl>

        <h2 className="mt-6 text-xl">Yang perlu kamu lakukan</h2>
        <ul className="mt-2 flex flex-col gap-2">
          {e.guidance.map((g) => (
            <li key={g} className="flex gap-2.5">
              <Icon name="check" size={20} className="mt-0.5 shrink-0 text-primary" />
              <span>{g}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex gap-2 border-t border-line px-5 py-4">
        <Button variant="secondary" icon="lapor" onClick={() => navigate('/lapor')}>
          Kirim laporan
        </Button>
      </div>
    </div>
  )
}
