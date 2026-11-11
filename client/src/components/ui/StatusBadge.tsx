import Icon from '../icons/Icon'
import type { Status } from '@/lib/types'

export const STATUS_META: Record<
  Status,
  { label: string; text: string; tint: string; fill: string; hex: string }
> = {
  aman: {
    label: 'Aman',
    text: 'text-aman-text',
    tint: 'bg-aman-tint',
    fill: 'bg-aman',
    hex: '#2E7D4F',
  },
  waspada: {
    label: 'Waspada',
    text: 'text-waspada-text',
    tint: 'bg-waspada-tint',
    fill: 'bg-waspada',
    hex: '#B77900',
  },
  siaga: {
    label: 'Siaga',
    text: 'text-siaga-text',
    tint: 'bg-siaga-tint',
    fill: 'bg-siaga',
    hex: '#D9531E',
  },
  awas: {
    label: 'Awas',
    text: 'text-awas-text',
    tint: 'bg-awas-tint',
    fill: 'bg-awas',
    hex: '#B3261E',
  },
}

/** Status selalu tampil sebagai warna + ikon + label. */
export default function StatusBadge({
  status,
  size = 'md',
}: {
  status: Status
  size?: 'md' | 'lg'
}) {
  const m = STATUS_META[status]
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-input font-bold ${m.tint} ${m.text} ${
        size === 'lg' ? 'px-2.5 py-1 text-lg' : 'px-2 py-0.5 text-base'
      }`}
    >
      <Icon name={status} size={size === 'lg' ? 20 : 18} />
      <span>
        <span className="sr-only">Status: </span>
        {m.label}
      </span>
    </span>
  )
}
