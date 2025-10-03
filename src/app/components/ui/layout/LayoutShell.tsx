'use client'

import React, { useMemo, useState } from 'react'
import { usePathname } from 'next/navigation'
import Sidebar from './Sidebar'
import type { SidebarItem } from '@/app/types/sidebar'

interface LayoutShellProps {
  sidebarItems: SidebarItem[]
  children: React.ReactNode
}

/** Ширина сайдбара в развёрнутом виде (десктоп) */
export const SIDEBAR_WIDTH_PX = 280
/** Ширина сайдбара в свернутом виде (десктоп) */
export const SIDEBAR_COLLAPSED_PX = 72

export default function LayoutShell({ sidebarItems, children }: LayoutShellProps) {
  const pathname = usePathname()
  const activeHref = useMemo(() => pathname || '/', [pathname])

  // состояние: свернут ли сайдбар (десктоп)
  const [collapsed, setCollapsed] = useState(false)
  // состояние: открыт ли мобильный сайдбар (оверлей)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="relative min-h-dvh bg-[var(--page-background)] text-[var(--foreground)]">
      {/* Мобильный хедер */}
      <header className="lg:hidden sticky top-0 z-40 border-b border-base bg-[color:var(--card-bg)]/95 backdrop-blur">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            type="button"
            aria-label="Открыть меню"
            className="cursor-pointer rounded-md border border-base px-3 py-2 text-sm"
            onClick={() => setMobileOpen(true)}
          >
            ☰
          </button>
          <div className="text-sm opacity-70">Меню</div>
          <div className="w-9" />
        </div>
      </header>

      {/* Мобильный оверлей + выезжающий сайдбар */}
      <div
        className={`lg:hidden fixed inset-0 z-40 transition-opacity ${mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setMobileOpen(false)}
        style={{ background: 'rgba(0,0,0,0.35)' }}
      />
      <aside
        className={`lg:hidden fixed inset-y-0 left-0 z-50 w-[80vw] max-w-[320px] transform bg-[var(--background)] shadow-2xl transition-transform ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
        aria-hidden={!mobileOpen}
      >
        <Sidebar
          items={sidebarItems}
          activeHref={activeHref}
          collapsed={false}
          onToggle={() => setCollapsed(v => !v)}
          onNavigate={() => setMobileOpen(false)}
          isMobile
        />
      </aside>

      {/* Десктопная раскладка */}
      <div className="hidden lg:block">
        <div className="fixed inset-y-0 left-0 z-30"
          style={{ width: collapsed ? SIDEBAR_COLLAPSED_PX : SIDEBAR_WIDTH_PX }}>
          <Sidebar
            items={sidebarItems}
            activeHref={activeHref}
            collapsed={collapsed}
            onToggle={() => setCollapsed(v => !v)}
          />
        </div>
        <main
          className="min-h-dvh transition-all"
          style={{
            marginLeft: (collapsed ? SIDEBAR_COLLAPSED_PX : SIDEBAR_WIDTH_PX),
          }}
        >
          <div className="px-4 md:px-6 py-6">
            {children}
          </div>
        </main>
      </div>

      {/* Контент на мобильных — под шапкой, без отступа на сайдбар */}
      <div className="lg:hidden">
        <main className="px-4 md:px-6 py-6">{children}</main>
      </div>
    </div>
  )
}
