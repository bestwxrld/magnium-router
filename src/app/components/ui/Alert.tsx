import { HTMLAttributes } from 'react'
import { twMerge } from 'tailwind-merge'

type Variant = 'info' | 'success' | 'warning' | 'error'

interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: Variant
}

const CLASSES: Record<Variant, string> = {
  info: 'bg-[color:var(--info-bg)] text-[color:var(--info-fg)] border-[color:var(--info-border)]',
  success: 'bg-[color:var(--success-bg)] text-[color:var(--success-fg)] border-[color:var(--success-border)]',
  warning: 'bg-[color:var(--warning-bg)] text-[color:var(--warning-fg)] border-[color:var(--warning-border)]',
  error: 'bg-[color:var(--error-bg)] text-[color:var(--error-fg)] border-[color:var(--error-border)]',
}

export function Alert({ className, variant = 'info', ...rest }: AlertProps) {
  const classes = CLASSES[variant]
  return (
    <div
      role="alert"
      className={twMerge(
        'rounded-xl border px-4 py-3 text-sm transition-colors duration-300',
        classes,
        className
      )}
      {...rest}
    />
  )
}
