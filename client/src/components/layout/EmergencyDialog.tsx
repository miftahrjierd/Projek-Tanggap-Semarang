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
      <div className="px-6 pt-5">
        <a
          href={`tel:${first.number}`}
          className="flex items-center gap-4 rounded-input bg-awas-tint px-4 py-3 hover:bg-[#f3dcda]"
        >
          <span className="font-display text-[40px] leading-none font-semibold text-awas-text">
            {first.number}
          </span>
          <span className="flex-1">
            <span className="block font-bold">{first.name}</span>
            <span className="text-ink-2">{first.note}. Gratis, tanpa pulsa.</span>
          </span>
          <span className="inline-flex min-h-11 items-center gap-2 rounded-input bg-awas px-4 font-bold text-white">
            <Icon name="phone" size={20} />
            Telepon {first.number}
          </span>
        </a>
      </div>
      <ul className="px-6 py-2">
        {rest.map((n) => (
          <li key={n.number} className="flex items-center gap-4 border-b border-line py-2.5 last:border-b-0">
            <span className="w-14 font-display text-2xl font-semibold">{n.number}</span>
            <span className="flex-1">{n.name}</span>
            <a
              href={`tel:${n.number}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-input border border-line-strong px-3 font-bold text-primary hover:bg-primary-tint"
            >
              <Icon name="phone" size={18} />
              Telepon
              <span className="sr-only">{n.name}</span>
            </a>
          </li>
        ))}
        <li className="flex items-center gap-4 border-t border-line py-2.5">
          <span className="w-14 text-ink-2">
            <Icon name="pin" size={22} />
          </span>
          <span className="flex-1">
            <span className="block">BPBD setempat</span>
            <span className="text-ink-2">
              Nomor mengikuti provinsi dari lokasimu. Belum tersedia di mockup.
            </span>
          </span>
        </li>
      </ul>
      <div className="flex flex-wrap items-center gap-x-3 border-t border-line px-6 py-3">
        <span className="flex-1">Sambil menunggu bantuan, ikuti langkah pertolongan pertama.</span>
        <button
          type="button"
          onClick={onOpenGuide}
          className="inline-flex min-h-11 items-center gap-2 font-bold text-primary underline underline-offset-4"
        >
          <Icon name="panduan" size={20} />
          Buka panduan pertolongan pertama
        </button>
      </div>
      <p className="border-t border-line bg-bg px-6 py-3 text-ink-2">
        Semua nomor wajib dicek ulang ke situs resmi BNPB, Basarnas, dan Kemenkes
        sebelum rilis.
      </p>
    </Dialog>
  )
}
