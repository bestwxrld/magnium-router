'use client'

import { HTMLAttributes } from 'react'
import { twMerge } from 'tailwind-merge'

export function Badge({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={twMerge(
        'inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium cursor-pointer transition-colors duration-300',
        'bg-[color:var(--badge-bg)] text-[color:var(--badge-fg)] border-[color:var(--badge-border)]',
        className
      )}
      {...props}
    />
  )
}
