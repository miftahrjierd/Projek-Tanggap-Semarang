import { useId, type ReactNode } from 'react'
import Icon from '../icons/Icon'

const control =
  'w-full min-h-11 rounded-input border border-line-strong bg-surface px-3 text-base text-ink placeholder:text-ink-2 hover:border-ink focus-visible:border-primary aria-[invalid=true]:border-awas'

type Base = { label: string; hint?: string; error?: string; className?: string }

function Wrap({
  id,
  label,
  hint,
  error,
  className = '',
  children,
}: Base & { id: string; children: ReactNode }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="font-bold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-ink-2">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="text-awas-text">
          {error}
        </p>
      )}
    </div>
  )
}

const describedBy = (id: string, hint?: string, error?: string) =>
  [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') ||
  undefined

export function Input({
  label,
  hint,
  error,
  className,
  suffix,
  ...rest
}: Base &
  Omit<React.InputHTMLAttributes<HTMLInputElement>, 'className'> & {
    suffix?: string
  }) {
  const id = useId()
  return (
    <Wrap id={id} label={label} hint={hint} error={error} className={className}>
      <div className="relative">
        <input
          id={id}
          aria-invalid={!!error}
          aria-describedby={describedBy(id, hint, error)}
          className={`${control} ${suffix ? 'pr-14' : ''}`}
          {...rest}
        />
        {suffix && (
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-ink-2">
            {suffix}
          </span>
        )}
      </div>
    </Wrap>
  )
}

export function Textarea({
  label,
  hint,
  error,
  className,
  ...rest
}: Base & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'>) {
  const id = useId()
  return (
    <Wrap id={id} label={label} hint={hint} error={error} className={className}>
      <textarea
        id={id}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, hint, error)}
        className={`${control} min-h-32 py-2.5 leading-normal`}
        {...rest}
      />
    </Wrap>
  )
}

export function Select({
  label,
  hint,
  error,
  className,
  options,
  ...rest
}: Base &
  Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'className'> & {
    options: { value: string; label: string }[]
  }) {
  const id = useId()
  return (
    <Wrap id={id} label={label} hint={hint} error={error} className={className}>
      <div className="relative">
        <select
          id={id}
          aria-describedby={describedBy(id, hint, error)}
          className={`${control} appearance-none pr-10`}
          {...rest}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <Icon
          name="chevronDown"
          size={20}
          className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-ink-2"
        />
      </div>
    </Wrap>
  )
}
