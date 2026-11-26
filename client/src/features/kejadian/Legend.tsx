import Icon from '@/components/icons/Icon'
import { STATUS_META } from '@/components/ui/StatusBadge'
import type { Status } from '@/lib/types'

export default function Legend({
  showFacilities,
  onToggleFacilities,
}: {
  showFacilities: boolean
  onToggleFacilities: () => void
}) {
  return (
    <div className="absolute bottom-8 left-3 z-[500] rounded-panel border border-line bg-surface px-3.5 py-2.5 shadow-float sm:px-4 sm:py-3">
      <p className="mb-1.5 text-sm font-bold sm:text-base">Status</p>
      <ul className="flex flex-col gap-1">
        {(Object.keys(STATUS_META) as Status[])
          .slice()
          .reverse()
          .map((s) => (
            <li key={s} className={`flex items-center gap-2 text-sm sm:text-base ${STATUS_META[s].text}`}>
              <span className={`grid size-5 place-items-center rounded-full text-white sm:size-6 ${STATUS_META[s].fill}`}>
                <Icon name={s} size={13} />
              </span>
              <span className="font-bold">{STATUS_META[s].label}</span>
            </li>
          ))}
      </ul>
      <div className="mt-2.5 border-t border-line pt-2">
        <label className="flex min-h-9 cursor-pointer items-center gap-2 text-xs font-bold text-ink sm:text-sm">
          <input
            type="checkbox"
            checked={showFacilities}
            onChange={onToggleFacilities}
            className="size-4 accent-primary"
          />
          <span>Posko &amp; Faskes</span>
        </label>
      </div>
    </div>
  )
}
