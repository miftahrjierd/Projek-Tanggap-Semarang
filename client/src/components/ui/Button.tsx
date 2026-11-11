import type { ButtonHTMLAttributes, ReactNode } from 'react'
import Icon, { type IconName } from '../icons/Icon'

type Variant = 'primary' | 'secondary' | 'quiet'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  icon?: IconName
  size?: 'md' | 'lg'
  children: ReactNode
}

const styles: Record<Variant, string> = {
  primary:
    'bg-primary text-white hover:bg-primary-hover disabled:bg-line disabled:text-ink-2',
  secondary:
    'bg-surface text-primary border border-line-strong hover:bg-primary-tint disabled:text-ink-2',
  quiet: 'text-primary hover:bg-primary-tint',
}

export default function Button({
  variant = 'primary',
  icon,
  size = 'md',
  className = '',
  children,
  type = 'button',
  ...rest
}: Props) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-input font-bold whitespace-nowrap transition-colors disabled:cursor-not-allowed ${
        size === 'lg' ? 'min-h-12 px-5 text-lg' : 'min-h-11 px-4 text-base'
      } ${styles[variant]} ${className}`}
      {...rest}
    >
      {icon && <Icon name={icon} size={size === 'lg' ? 22 : 20} />}
      {children}
    </button>
  )
}
