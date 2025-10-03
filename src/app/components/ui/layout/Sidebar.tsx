'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { twMerge } from 'tailwind-merge'
import type { SidebarItem } from '@/app/types/sidebar'
import { Sun, Moon, ChevronLeft } from 'lucide-react'

export interface SidebarProps {
  items: SidebarItem[]
  activeHref: string
  collapsed?: boolean
  onToggle?: () => void
  /* мобильный режим (drawer), чтобы закрывать по клику на ссылку */
  onNavigate?: () => void
  isMobile?: boolean
}

function useTheme() {
  const [mode, setMode] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    const saved = (localStorage.getItem('theme') as 'light' | 'dark' | null)
    if (saved) return saved
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
    return prefersDark ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode)
    localStorage.setItem('theme', mode)
  }, [mode])

  const toggle = () => setMode(m => (m === 'dark' ? 'light' : 'dark'))
  return { mode, toggle }
}

type Coords = { x: number; y: number }

export default function Sidebar({
  items,
  activeHref,
  collapsed = false,
  onToggle,
  onNavigate,
  isMobile = false,
}: SidebarProps) {
  const { mode, toggle } = useTheme()

  const menu = useMemo(() => items, [items])

  // ====== превью типографии только на десктопах 
  const [canPreview, setCanPreview] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [mountedPreview, setMountedPreview] = useState(false)
  const [pos, setPos] = useState<Coords>({ x: 0, y: 0 })
  const iframeRef = useRef<HTMLIFrameElement | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const ok = window.matchMedia?.('(pointer: fine)').matches ?? false
    setCanPreview(ok)
  }, [])

  useEffect(() => {
    if (!showPreview || !canPreview) return
    if (!mountedPreview) setMountedPreview(true)

    const handler = (e: MouseEvent) => {
      const padding = 16
      const w = 480
      const h = 320
      const vw = window.innerWidth
      const vh = window.innerHeight
      let x = e.clientX + 18
      let y = e.clientY + 18
      if (x + w + padding > vw) x = vw - w - padding
      if (y + h + padding > vh) y = vh - h - padding
      setPos({ x, y })
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [showPreview, canPreview, mountedPreview])

  const handleEnterTypography = () => {
    if (!canPreview) return
    setShowPreview(true)
  }
  const handleLeaveTypography = () => {
    setShowPreview(false)
  }

  // Инжект CSS в iframe
  const handleIframeLoad = () => {
    const iframe = iframeRef.current
    if (!iframe) return
    try {
      const doc = iframe.contentDocument || iframe.contentWindow?.document
      if (!doc) return
      const styleEl = doc.createElement('style')
      styleEl.textContent = `
        html, body { overflow: hidden !important; }
        *::-webkit-scrollbar { display: none !important; }
        * { scrollbar-width: none !important; }
        /* спрятать мобильный хедер из LayoutShell (sticky top-0) */
        header.sticky.top-0 { display: none !important; }
        /* снять max-width контейнера на странице типографии */
        .mx-auto.max-w-6xl { max-width: none !important; }
        /* немного уменьшить внутренние отступы, чтобы больше поместилось */
        .px-4 { padding-left: 8px !important; padding-right: 8px !important; }
        .md\\:px-6 { padding-left: 8px !important; padding-right: 8px !important; }
        .py-6 { padding-top: 8px !important; padding-bottom: 8px !important; }
      `
      doc.head.appendChild(styleEl)
    } catch {
    }
  }

  const baseCls =
    'h-full flex flex-col bg-[var(--background)] text-[var(--foreground)] border-r border-[color:var(--card-border)]'
  const widthCls = isMobile ? 'w-full' : collapsed ? 'w-[72px]' : 'w-[280px]'

  return (
    <nav className={twMerge(baseCls, widthCls)}>
      {/* Верхняя панель */}
      <div className="flex items-center gap-2 px-3 py-3 border-b border-[color:var(--card-border)]">
        <div className="flex-1 min-w-0">
          {!collapsed ? (
            <div className="font-semibold truncate">Навигация</div>
          ) : (
            <div className="text-center w-full text-sm opacity-70">≡</div>
          )}
        </div>
        <button
          type="button"
          aria-label="Переключить тему"
          className="cursor-pointer rounded-md px-2 py-1 text-xs hover:bg-[var(--foreground)]/5 focus:outline-none"
          onClick={toggle}
          title={mode === 'dark' ? 'Тёмная' : 'Светлая'}
        >
          {mode === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>
      </div>

      {/* Пункты меню */}
      <div className="flex-1 overflow-y-auto px-2 py-3 space-y-1">
        {menu.map(item => {
          const active = activeHref === item.href
          const isTypography = item.id === 'typography'
          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => onNavigate?.()}
              onMouseEnter={isTypography ? handleEnterTypography : undefined}
              onMouseLeave={isTypography ? handleLeaveTypography : undefined}
              className={twMerge(
                'group flex items-center gap-2 rounded-lg px-2 py-2 text-sm transition',
                active
                  ? 'bg-[color:var(--brand)] text-[var(--brand-foreground)]'
                  : 'hover:bg-[color:var(--foreground)]/5'
              )}
              title={!collapsed ? item.description : item.title}
            >
              {/* Иконка из конфига */}
              {item.icon && (
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center">
                  {item.icon}
                </span>
              )}
              {!collapsed && <span className="truncate">{item.title}</span>}
            </Link>
          )
        })}
      </div>

      {/* Кнопка сворачивания */}
      <div className="mt-auto border-t border-[color:var(--card-border)] p-2">
        {!isMobile && (
          <button
            type="button"
            onClick={onToggle}
            className="w-full cursor-pointer rounded-lg px-2 py-2 text-sm hover:bg-[color:var(--foreground)]/5 inline-flex items-center justify-center gap-2 focus:outline-none"
          >
            <ChevronLeft className={twMerge('h-4 w-4 transition-transform', collapsed ? 'rotate-180' : '')} />
            {!collapsed && <span>Свернуть</span>}
          </button>
        )}
      </div>

      {/* Превью Типография */}
      {mountedPreview && showPreview && (
        <div
          className="fixed z-[60] rounded-xl shadow-xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] overflow-hidden"
          style={{
            width: 480,
            height: 320,
            left: pos.x,
            top: pos.y,
            pointerEvents: 'none', 
          }}
        >
          <div className="w-full h-full relative">
            <iframe
              ref={iframeRef}
              title="Typography preview"
              src="/typography?preview=1"
              className="absolute inset-0 w-[128%] h-[128%]" 
              loading="lazy"
              sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
              scrolling="no"
              onLoad={handleIframeLoad}
              style={{
                transform: 'scale(0.78)', 
                transformOrigin: 'top left',
                overflow: 'hidden',
              }}
            />
          </div>
        </div>
      )}
    </nav>
  )
}
