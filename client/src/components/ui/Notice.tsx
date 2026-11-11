import type { ReactNode } from 'react'
import Icon, { type IconName } from '../icons/Icon'

type Tone = 'info' | 'warning' | 'error'
const tones: Record<Tone, { cls: string; icon: IconName }> = {
  info: { cls: 'bg-primary-tint text-ink', icon: 'info' },
  warning: { cls: 'bg-waspada-tint text-ink', icon: 'offline' },
  error: { cls: 'bg-awas-tint text-ink', icon: 'awas' },
}

/** Pesan kondisi sistem (offline, cadangan, galat). */
export default function Notice({
  tone = 'info',
  icon,
  title,
  children,
  action,
}: {
  tone?: Tone
  icon?: IconName
  title: string
  children?: ReactNode
  action?: ReactNode
}) {
  const t = tones[tone]
  return (
    <div role="status" className={`flex gap-3 rounded-input px-4 py-3 ${t.cls}`}>
      <Icon name={icon ?? t.icon} size={20} className="mt-0.5 shrink-0" />
      <div className="flex-1">
        <p className="font-bold">{title}</p>
        {children && <div className="text-ink-2">{children}</div>}
        {action && <div className="mt-2">{action}</div>}
      </div>
    </div>
  )
}
