'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { twMerge } from 'tailwind-merge'
import { ButtonHTMLAttributes, forwardRef } from 'react'

const styles = cva(
  'inline-flex items-center justify-center select-none rounded-md font-medium transition-[box-shadow,filter] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
  {
    variants: {
      variant: {
        solid: 'bg-[color:var(--btn-solid-bg)] text-[color:var(--btn-solid-fg)] hover:brightness-95',
        outline:
          'border border-[color:var(--btn-outline-border)] text-[color:var(--btn-outline-fg)] bg-[color:var(--btn-outline-bg)] hover:bg-[color:var(--btn-outline-fg)]/10',
        ghost:
          'text-[color:var(--btn-ghost-fg)] bg-[color:var(--btn-ghost-bg)] hover:bg-[color:var(--btn-ghost-fg)]/10',
      },
      size: {
        sm: 'h-8 px-3 text-sm rounded-md',
        md: 'h-10 px-4 text-base rounded-md',
        lg: 'h-12 px-6 text-lg rounded-lg',
      },
    },
    defaultVariants: { variant: 'solid', size: 'md' },
  }
)

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof styles> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={twMerge(styles({ variant, size }), className)} {...props} />
  )
)
Button.displayName = 'Button'
