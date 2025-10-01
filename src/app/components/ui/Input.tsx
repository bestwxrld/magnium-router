import { forwardRef, type InputHTMLAttributes } from 'react'
import { twMerge } from 'tailwind-merge'

export type InputProps = InputHTMLAttributes<HTMLInputElement>

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={twMerge(
        'h-10 w-full rounded-xl px-3 outline-none',
        'bg-[color:var(--input-bg)] text-[color:var(--input-fg)] placeholder-[color:var(--input-placeholder)]',
        'border border-[color:var(--input-border)] focus:border-[color:var(--brand)] focus:ring-2 focus:ring-[color:var(--brand)]/30',
        className
      )}
      {...props}
    />
  )
)

Input.displayName = 'Input'
