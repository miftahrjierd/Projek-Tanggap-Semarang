import Icon from '@/components/icons/Icon'
import { NATIONAL } from './panduan.constants'

export default function UrgentBanner() {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-input bg-awas-tint px-4 py-3">
      <Icon name="awas" size={22} className="text-awas-text" />
      <p className="flex-1 font-bold text-awas-text">Kondisi ini bisa mengancam nyawa. Telepon {NATIONAL} sekarang.</p>
      <a
        href={`tel:${NATIONAL}`}
        className="inline-flex min-h-11 items-center gap-2 rounded-input bg-awas px-4 font-bold text-white"
      >
        <Icon name="phone" size={20} />
        Telepon {NATIONAL}
      </a>
    </div>
  )
}
