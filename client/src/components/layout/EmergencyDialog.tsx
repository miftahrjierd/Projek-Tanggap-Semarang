import Dialog from '../ui/Dialog'
import Icon from '../icons/Icon'
import { EMERGENCY_NUMBERS } from '@/lib/constants'

export default function EmergencyDialog({
  open,
  onClose,
  onOpenGuide,
}: {
  open: boolean
  onClose: () => void
  onOpenGuide: () => void
}) {
  const [first, ...rest] = EMERGENCY_NUMBERS
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Nomor darurat"
      description="Pilih nomor untuk menelepon langsung."
    >
      <div className="max-h-[75dvh] overflow-y-auto">
        <div className="px-4 pt-4 sm:px-6 sm:pt-5">
          <a
            href={`tel:${first.number}`}
            className="flex flex-wrap items-center gap-3 rounded-input bg-awas-tint px-4 py-3 hover:bg-[#f3dcda] sm:gap-4"
          >
            <span className="font-display text-4xl leading-none font-semibold tabular-nums text-awas-text">
              {first.number}
            </span>
            <span className="min-w-[160px] flex-1">
              <span className="block font-bold">{first.name}</span>
              <span className="text-sm text-ink-2">{first.note}</span>
            </span>
            <span className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-input bg-awas px-4 font-bold text-white">
              <Icon name="phone" size={20} />
              Telepon {first.number}
            </span>
          </a>
        </div>
        <ul className="px-4 py-2 sm:px-6">
          {rest.map((n) => (
            <li
              key={n.number}
              className="flex items-center justify-between gap-3 border-b border-line py-3 last:border-b-0"
            >
              <div className="min-w-0 flex-1">
                <span className="block font-display text-xl leading-tight font-semibold tabular-nums text-ink">
                  {n.number}
                </span>
                <span className="block font-bold text-ink">{n.name}</span>
                {n.note && <span className="block text-sm text-ink-2">{n.note}</span>}
              </div>
              <a
                href={`tel:${n.number}`}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-input border border-line-strong px-3 font-bold text-primary hover:bg-primary-tint"
              >
                <Icon name="phone" size={18} />
                Telepon
                <span className="sr-only">{n.name}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line px-4 py-3 sm:px-6">
          <span className="flex-1 text-sm sm:text-base">
            Sambil menunggu bantuan, ikuti langkah pertolongan pertama.
          </span>
          <button
            type="button"
            onClick={onOpenGuide}
            className="inline-flex min-h-11 items-center gap-2 font-bold text-primary underline underline-offset-4"
          >
            <Icon name="panduan" size={20} />
            Buka panduan pertolongan pertama
          </button>
        </div>
        <p className="border-t border-line bg-bg px-4 py-3 text-sm text-ink-2 sm:px-6">
          Nomor layanan mengacu pada kanal darurat nasional dan Kota Semarang (112, BPBD, PMI, Basarnas, dan Kemenkes).
        </p>
      </div>
    </Dialog>
  )
}
