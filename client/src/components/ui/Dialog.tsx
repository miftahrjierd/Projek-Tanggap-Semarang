import { useEffect, useRef, type ReactNode } from 'react'
import Icon from '../icons/Icon'

/** Modal berbasis <dialog>: fokus terkunci, Esc menutup, fokus kembali ke pemicu. */
export default function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  width = 'max-w-lg',
}: {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: ReactNode
  width?: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="dialog-title"
      className={`m-auto w-[calc(100%-2rem)] ${width} rounded-panel bg-surface p-0 text-ink shadow-float backdrop:bg-ink/40 open:animate-[dialog-in_160ms_ease-out]`}
    >
      <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-4">
        <div>
          <h2 id="dialog-title" className="text-2xl">
            {title}
          </h2>
          {description && <p className="mt-1 text-ink-2">{description}</p>}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="-mr-2 grid size-11 shrink-0 place-items-center rounded-input text-ink-2 hover:bg-bg"
        >
          <Icon name="close" size={22} />
          <span className="sr-only">Tutup</span>
        </button>
      </div>
      {children}
    </dialog>
  )
}
