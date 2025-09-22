'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { twMerge } from 'tailwind-merge'
import { ButtonHTMLAttributes, forwardRef } from 'react'

const styles = cva(
  'inline-flex items-center justify-center select-none rounded-xs text-sm font-medium transition-[box-shadow,filter] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
  {
    variants: {
      variant: {
        solid: 'bg-brand text-white hover:brightness-95',
        outline: 'border border-brand text-brand bg-transparent hover:bg-brand/5',
        ghost: 'text-brand hover:bg-brand/5',
      },
      size: {
        sm: 'h-8 px-3 text-sm',
        md: 'h-10 px-4 text-base',
        lg: 'h-12 px-6 text-lg',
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
