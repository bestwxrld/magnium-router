'use client'

import React, { useEffect, useState } from 'react'
import LayoutShell from '@/app/components/ui/layout/LayoutShell'
import PageArcTransition from '@/app/components/ui/PageArcTransition'
import type { SidebarItem } from '@/app/types/sidebar'

import DraggableCanvas from '@/app/components/ui/canvas/DraggableCanvas'
import { RegistryProvider } from '@/app/components/ui/canvas/registry'
import { CounterWidget } from '@/app/components/ui/custom/CounterWidget'
import { TextWidget } from '@/app/components/ui/custom/TextWidget'

// Иконки для пунктов меню
import { Home as HomeIcon, Type as TypeIcon } from 'lucide-react'

const sidebarItems: SidebarItem[] = [
  {
    id: 'home',
    title: 'Главная',
    href: '/',
    description: 'Стартовая панель',
    icon: <HomeIcon className="h-5 w-5" />,
  },
  {
    id: 'typography',
    title: 'Типография',
    href: '/typography',
    description: 'Демо типографики',
    icon: <TypeIcon className="h-5 w-5" />,
  },
]

export default function Home() {
  const [exitActive, setExitActive] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem('arc-exit') === '1') {
      sessionStorage.removeItem('arc-exit')
      setExitActive(true)
      const t = setTimeout(() => setExitActive(false), 2450)
      return () => clearTimeout(t)
    }
  }, [])

  return (
    <>
      <PageArcTransition
        active={exitActive}
        variant="slideUpArc"
        durationMs={2200}
        showTitle
        title="Добро пожаловать"
      />

      <LayoutShell sidebarItems={sidebarItems}>
        <RegistryProvider components={[CounterWidget, TextWidget]}>
          <DraggableCanvas />
        </RegistryProvider>
      </LayoutShell>
    </>
  )
}
