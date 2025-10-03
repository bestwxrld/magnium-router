'use client'

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { CanvasAPI, CanvasItem, CanvasState, Link } from '@/app/types/canvas'
import type { Layouts } from 'react-grid-layout'

const CanvasCtx = createContext<CanvasAPI | null>(null)
const LS_KEY = 'canvas-state-v1'

function newId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}

export function CanvasProvider({
  children,
  initial,
}: {
  children: React.ReactNode
  initial?: Partial<CanvasState>
}) {
  const [items, setItems] = useState<CanvasItem[]>(initial?.items ?? [])
  const [links, setLinks] = useState<Link[]>(initial?.links ?? [])
  const [layouts, setLayoutsState] = useState<Layouts>(initial?.layouts ?? { lg: [] })

  // Флаг "состояние загружено из localStorage"
  const [hydrated, setHydrated] = useState(false)

  // 1) Загрузка из localStorage один раз при монтировании
  useEffect(() => {
    try {
      const raw = typeof window !== 'undefined' ? localStorage.getItem(LS_KEY) : null
      if (raw) {
        const parsed = JSON.parse(raw) as CanvasState
        setItems(parsed.items ?? [])
        setLinks(parsed.links ?? [])
        setLayoutsState(parsed.layouts ?? { lg: [] })
      }
    } catch {
      // игнор битого JSON
    } finally {
      setHydrated(true) 
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    const state: CanvasState = { items, links, layouts }
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state))
    } catch {
      // ignore quota errors
    }
  }, [items, links, layouts, hydrated])

  const addComponent: CanvasAPI['addComponent'] = useCallback((type, opts) => {
    const id = newId('node')
    const title = opts?.title ?? type
    setItems(prev => [...prev, { id, type, title, props: opts?.props, collapsed: false }])

    setLayoutsState(prev => {
      const lg = prev.lg ? [...prev.lg] : []
      lg.push({
        i: id,
        x: (lg.length % 2) * 6,
        y: Math.floor(lg.length / 2) * 6,
        w: 6,
        h: 6,
      })
      return { ...prev, lg }
    })

    return id
  }, [])

  const removeComponent = useCallback((id: string) => {
    setItems(prev => prev.filter(i => i.id !== id))
    setLinks(prev => prev.filter(l => l.from !== id && l.to !== id))
    setLayoutsState(prev => ({ ...prev, lg: (prev.lg ?? []).filter(l => l.i !== id) }))
  }, [])

  const renameComponent = useCallback((id: string, title: string) => {
    setItems(prev => prev.map(i => (i.id === id ? { ...i, title } : i)))
  }, [])

  const toggleCollapse = useCallback((id: string) => {
    // 1) флаг collapsed
    setItems(prev => prev.map(it => (it.id === id ? { ...it, collapsed: !it.collapsed } : it)))

    // 2) высота в layout
    setLayoutsState(prev => {
      const lg = (prev.lg ?? []).map(l => {
        if (l.i !== id) return l
        // Находим текущее (до инвертирования в state) значение в items
        const current = items.find(i => i.id === id)
        const wasCollapsed = current?.collapsed ?? false
        if (!wasCollapsed) {
          const currentH = l.h
          setItems(prevItems => prevItems.map(it => (it.id === id ? { ...it, lastH: currentH } : it)))
          return { ...l, h: 2 }
        } else {
          const lastH = current?.lastH ?? 6
          return { ...l, h: lastH }
        }
      })
      return { ...prev, lg }
    })
  }, [items])

  const updateProps = useCallback((id: string, patch: Record<string, unknown>) => {
    setItems(prev =>
      prev.map(i => (i.id === id ? { ...i, props: { ...(i.props ?? {}), ...patch } } : i))
    )
  }, [])

  const link = useCallback((a: string, b: string) => {
    if (a === b) return
    const id = newId('link')
    setLinks(prev => {
      if (prev.some(l => (l.from === a && l.to === b) || (l.from === b && l.to === a))) return prev
      return [...prev, { id, from: a, to: b }]
    })
  }, [])

  const unlink = useCallback((linkId: string) => {
    setLinks(prev => prev.filter(l => l.id !== linkId))
  }, [])

  const setLayouts = useCallback((next: Layouts) => setLayoutsState(next), [])

  const clearCanvas = useCallback(() => {
    setItems([])
    setLinks([])
    setLayoutsState({ lg: [] })
    try {
      localStorage.removeItem(LS_KEY)
    } catch {
    }
  }, [])

  const api = useMemo<CanvasAPI>(
    () => ({
      items,
      links,
      layouts,
      addComponent,
      removeComponent,
      toggleCollapse,
      renameComponent,
      updateProps,
      link,
      unlink,
      setLayouts,
      clearCanvas,
    }),
    [
      items,
      links,
      layouts,
      addComponent,
      removeComponent,
      toggleCollapse,
      renameComponent,
      updateProps,
      link,
      unlink,
      setLayouts,
      clearCanvas,
    ]
  )

  return <CanvasCtx.Provider value={api}>{children}</CanvasCtx.Provider>
}

export function useCanvas() {
  const ctx = useContext(CanvasCtx)
  if (!ctx) throw new Error('CanvasProvider is missing')
  return ctx
}
