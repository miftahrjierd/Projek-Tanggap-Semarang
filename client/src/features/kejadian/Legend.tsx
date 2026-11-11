import Icon from '@/components/icons/Icon'
import { STATUS_META } from '@/components/ui/StatusBadge'
import type { Status } from '@/lib/types'

export default function Legend() {
  return (
    <div className="absolute bottom-8 left-3 z-[500] rounded-panel border border-line bg-surface px-4 py-3 shadow-float">
      <p className="mb-1.5 font-bold">Status</p>
      <ul className="flex flex-col gap-1">
        {(Object.keys(STATUS_META) as Status[])
          .slice()
          .reverse()
          .map((s) => (
            <li key={s} className={`flex items-center gap-2 ${STATUS_META[s].text}`}>
              <span className={`grid size-6 place-items-center rounded-full text-white ${STATUS_META[s].fill}`}>
                <Icon name={s} size={14} />
              </span>
              <span className="font-bold">{STATUS_META[s].label}</span>
            </li>
          ))}
      </ul>
    </div>
  )
}
