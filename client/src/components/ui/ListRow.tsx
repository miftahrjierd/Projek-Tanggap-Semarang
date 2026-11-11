import type { ReactNode } from 'react'
import Icon, { type IconName } from '../icons/Icon'

type Props = {
  icon: IconName
  title: ReactNode
  meta: ReactNode
  trailing?: ReactNode
  selected?: boolean
  isNew?: boolean
  onSelect?: () => void
}

/** Baris data bergaris pemisah. Bukan kartu. */
export default function ListRow({
  icon,
  title,
  meta,
  trailing,
  selected,
  isNew,
  onSelect,
}: Props) {
  const body = (
    <>
      <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-input bg-bg text-ink">
        <Icon name={icon} size={22} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-center gap-2 font-bold">
          <span className="truncate">{title}</span>
          {isNew && (
            <span className="inline-flex items-center gap-1 text-base font-normal text-primary">
              <span className="size-2 rounded-full bg-primary" aria-hidden />
              Baru
            </span>
          )}
        </span>
        <span className="text-ink-2">{meta}</span>
      </span>
      {trailing && <span className="shrink-0 pt-0.5">{trailing}</span>}
    </>
  )
  const base = `relative flex w-full items-start gap-3 px-5 py-3.5 text-left ${
    selected ? 'bg-primary-tint' : ''
  }`
  return (
    <li className="border-b border-line last:border-b-0">
      {onSelect ? (
        <button
          type="button"
          onClick={onSelect}
          aria-current={selected || undefined}
          className={`${base} hover:bg-bg focus-visible:-outline-offset-3 ${
            selected ? 'hover:bg-primary-tint' : ''
          }`}
        >
          {selected && (
            <span className="absolute inset-y-0 left-0 w-1 bg-primary" aria-hidden />
          )}
          {body}
        </button>
      ) : (
        <div className={base}>{body}</div>
      )}
    </li>
  )
}
