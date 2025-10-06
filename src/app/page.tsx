'use client'

import React, { useEffect, useState } from 'react'
import LayoutShell from '@/app/components/ui/layout/LayoutShell'
import PageArcTransition from '@/app/components/ui/PageArcTransition'
import sidebarItems from '@/app/config/sidebar-items'
import { RegistryProvider } from '@/app/components/ui/canvas/registry'
import DraggableCanvas from '@/app/components/ui/canvas/DraggableCanvas'
import { CounterWidget } from '@/app/components/ui/custom/CounterWidget'
import { TextWidget } from '@/app/components/ui/custom/TextWidget'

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
