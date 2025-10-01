'use client'

import { useState, useRef, useLayoutEffect, useEffect } from 'react'
import { twMerge } from 'tailwind-merge'

export type Tab = { id: string; label: string }

interface TabsProps {
  tabs: Tab[]
  defaultId: string
  onChange?: (id: string) => void
  animated?: boolean
  className?: string
}

export function Tabs({ tabs, defaultId, onChange, animated, className }: TabsProps) {
  const [active, setActive] = useState(defaultId)
  const activeRef = useRef<HTMLDivElement | null>(null)
  const indicatorRef = useRef<HTMLDivElement | null>(null)

  const measureActive = () => {
    if (activeRef.current && indicatorRef.current) {
      const rect = activeRef.current.getBoundingClientRect()
      const parentRect = activeRef.current.parentElement?.getBoundingClientRect()
      if (parentRect) {
        indicatorRef.current.style.width = `${rect.width}px`
        indicatorRef.current.style.transform = `translateX(${rect.left - parentRect.left}px)`
      }
    }
  }

  useLayoutEffect(() => {
    measureActive()
  }, [active])

  useEffect(() => {
    window.addEventListener('resize', measureActive)
    return () => window.removeEventListener('resize', measureActive)
  }, [])

  return (
    <div className={twMerge('relative border-b border-base transition-colors', className)}>
      <div className="flex gap-6 relative">
        {tabs.map(t => (
          <div
            key={t.id}
            ref={t.id === active ? activeRef : null}
            className={twMerge(
              'relative pb-2 text-sm font-medium transition-colors cursor-pointer',
              active === t.id
                ? 'text-brand'
                : 'text-[color:var(--foreground)]/70 hover:text-brand'
            )}
            onClick={() => {
              setActive(t.id)
              onChange?.(t.id)
            }}
          >
            {t.label}
            {!animated && active === t.id && (
              <div className="absolute bottom-0 left-0 h-0.5 w-full bg-brand transition-colors" />
            )}
          </div>
        ))}
      </div>

      {animated && (
        <div
          ref={indicatorRef}
          className="absolute bottom-0 h-0.5 bg-brand transition-all duration-300"
        />
      )}
    </div>
  )
}
