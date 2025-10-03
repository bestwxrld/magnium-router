'use client'

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import type { Layout, Layouts } from 'react-grid-layout'
import { toast } from 'sonner'
import { useCanvas } from './CanvasContext'
import { useRegistry } from './registry'
import ComponentCard from './ComponentCard'
import { Button, Input } from '@/app/components/ui'

interface RGLLikeProps {
  className?: string
  breakpoints: Record<string, number>
  cols: Record<string, number>
  rowHeight: number
  margin?: [number, number]
  compactType?: 'vertical' | 'horizontal' | null
  isResizable?: boolean
  isDraggable?: boolean
  layouts: Layouts
  onLayoutChange?: (current: Layout[], all: Layouts) => void
  onDrag?: (...args: unknown[]) => void
  onResize?: (...args: unknown[]) => void
  measureBeforeMount?: boolean
  draggableCancel?: string
  draggableHandle?: string
  children?: React.ReactNode
}

const ResponsiveGridLayout = dynamic(
  () =>
    import('react-grid-layout').then(m => ({
      default: m.WidthProvider(m.Responsive),
    })),
  { ssr: false }
) as React.ComponentType<RGLLikeProps>

// дождаться стабильной раскладки DOM после действий RGL
function doubleRAF(cb: () => void) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      setTimeout(cb, 16)
    })
  })
}

export function CanvasGrid() {
  const { items, layouts, setLayouts, links, clearCanvas, addComponent, link, unlink } = useCanvas()
  const registry = useRegistry()
  const containerRef = useRef<HTMLDivElement | null>(null)

  const [centers, setCenters] = useState<Record<string, { x: number; y: number }>>({})
  const [newType, setNewType] = useState<string>(() => Array.from(registry.map.keys())[0] ?? '')
  const [newTitle, setNewTitle] = useState<string>('Новая карточка')

  // режим связывания
  const [linkingFrom, setLinkingFrom] = useState<string | null>(null)
  const [mouse, setMouse] = useState<{ x: number; y: number } | null>(null)

  // ===== измерение центров карточек
  const measureCenters = () => {
    const root = containerRef.current
    if (!root) return
    const rootRect = root.getBoundingClientRect()
    const map: Record<string, { x: number; y: number }> = {}
    const nodes = root.querySelectorAll<HTMLElement>('.canvas-node[data-node-id]')
    nodes.forEach(el => {
      const id = el.getAttribute('data-node-id')
      if (!id) return
      const r = el.getBoundingClientRect()
      map[id] = {
        x: r.left - rootRect.left + r.width / 2,
        y: r.top - rootRect.top + r.height / 2,
      }
    })
    setCenters(map)
  }

  const scheduleMeasureRef = useRef<number | null>(null)
  const scheduleMeasure = () => {
    if (scheduleMeasureRef.current) {
      cancelAnimationFrame(scheduleMeasureRef.current)
      scheduleMeasureRef.current = null
    }
    scheduleMeasureRef.current = requestAnimationFrame(() => {
      doubleRAF(measureCenters)
    })
  }

  useLayoutEffect(() => {
    scheduleMeasure()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, layouts])

  useEffect(() => {
    const onResize = () => scheduleMeasure()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  },)

  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === 'visible') scheduleMeasure()
    }
    const onPageShow = () => scheduleMeasure()
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('pageshow', onPageShow)
    return () => {
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pageshow', onPageShow)
    }
  },)

  // «резинка» в режиме связывания
  useEffect(() => {
    const root = containerRef.current
    if (!root || !linkingFrom) return
    const onMove = (e: MouseEvent) => {
      const rect = root.getBoundingClientRect()
      setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top })
    }
    const onLeave = () => setMouse(null)
    root.addEventListener('mousemove', onMove)
    root.addEventListener('mouseleave', onLeave)
    return () => {
      root.removeEventListener('mousemove', onMove)
      root.removeEventListener('mouseleave', onLeave)
    }
  }, [linkingFrom])

  // RGL события
  const onLayoutChange = (_: Layout[], all: Layouts) => {
    setLayouts(all)
    scheduleMeasure()
  }
  const onDrag = () => scheduleMeasure()
  const onResize = () => scheduleMeasure()

  // очистка холста
  const handleClear = () => {
    clearCanvas()
    setLinkingFrom(null)
    setMouse(null)
    setCenters({})
  }

  // добавление карточки
  const handleAdd = () => {
    if (!newType) return
    addComponent(newType, { title: newTitle || newType })
    scheduleMeasure()
  }

  // === алерты: старт и завершение связывания ===
  const handleStartLink = (fromId: string) => {
    setLinkingFrom(fromId)
    toast.info('Режим связывания активен')
  }

  const completeLinkTo = (targetId: string) => {
    if (!linkingFrom || linkingFrom === targetId) return

    // проверка на существующую связь (в любую сторону)
    const exists = links.some(
      (l) =>
        (l.from === linkingFrom && l.to === targetId) ||
        (l.from === targetId && l.to === linkingFrom)
    )
    if (exists) {
      toast.error('Эти элементы уже связаны')
      setLinkingFrom(null)
      setMouse(null)
      return
    }

    link(linkingFrom, targetId)
    toast.success('Успешное связывание')
    setLinkingFrom(null)
    setMouse(null)
    scheduleMeasure()
  }

  // Esc — отмена режима связывания
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLinkingFrom(null)
        setMouse(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // наблюдатели размеров (контейнер + карточки)
  useEffect(() => {
    const root = containerRef.current
    if (!root) return

    const roContainer = new ResizeObserver(() => scheduleMeasure())
    roContainer.observe(root)

    const roNodes = new ResizeObserver(() => scheduleMeasure())

    const attach = () => {
      const nodes = root.querySelectorAll<HTMLElement>('.canvas-node[data-node-id]')
      nodes.forEach(n => roNodes.observe(n))
    }
    const detach = () => {
      roNodes.disconnect()
    }

    attach()

    const mo = new MutationObserver(() => {
      detach()
      attach()
      scheduleMeasure()
    })
    mo.observe(root, { childList: true, subtree: true, attributes: true })

    return () => {
      roContainer.disconnect()
      roNodes.disconnect()
      mo.disconnect()
    }
  },)

  const pathD = (x1: number, y1: number, x2: number, y2: number) => {
    const mx = (x1 + x2) / 2
    return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`
  }

  return (
    <div className="relative min-h-[70vh]" ref={containerRef} style={{ overflow: 'visible' }}>
      {/* Панель действий */}
      <div className="mb-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex flex-wrap gap-2 items-center">
          <label className="text-sm opacity-70">Тип:</label>
          <select
            className="h-10 rounded-xl px-2 bg-[color:var(--input-bg)] text-[color:var(--input-fg)] border border-[color:var(--input-border)]"
            value={newType}
            onChange={(e) => setNewType(e.target.value)}
          >
            {Array.from(registry.map.values()).map(meta => (
              <option key={meta.type} value={meta.type}>
                {meta.title ?? meta.type}
              </option>
            ))}
          </select>
          <label className="ml-2 text-sm opacity-70">Название:</label>
          <div className="w-56">
            <Input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Название карточки"
            />
          </div>
          <Button size="sm" className="cursor-pointer" onClick={handleAdd}>
            Добавить
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleClear} className="cursor-pointer">
            Очистить холст
          </Button>
        </div>
      </div>

      {/* Линии под карточками */}
      <svg
        className="absolute inset-0 block w-full h-full"
        width="100%"
        height="100%"
        style={{ zIndex: 0, pointerEvents: 'none', overflow: 'visible', background: 'transparent' }}
      >
        {links.map(linkItem => {
          const a = centers[linkItem.from]
          const b = centers[linkItem.to]
          if (!a || !b) return null
          return (
            <path
              key={linkItem.id}
              d={pathD(a.x, a.y, b.x, b.y)}
              fill="none"
              stroke="var(--brand)"
              strokeWidth={2}
              strokeLinecap="round"
              style={{ pointerEvents: 'stroke', cursor: 'pointer' }}
              onClick={(e) => {
                e.stopPropagation()
                unlink(linkItem.id)
                scheduleMeasure()
              }}
            />
          )
        })}
        {linkingFrom && centers[linkingFrom] && mouse && (() => {
          const a = centers[linkingFrom]!
          return (
            <path
              d={pathD(a.x, a.y, mouse.x, mouse.y)}
              fill="none"
              stroke="var(--brand)"
              strokeWidth={2}
              strokeDasharray="6 6"
              style={{ pointerEvents: 'none' }}
            />
          )
        })()}
      </svg>

      {/* Карточки поверх */}
      <div className="relative z-10">
        <ResponsiveGridLayout
          className="layout"
          breakpoints={{ lg: 1024, md: 768, sm: 480, xs: 0 }}
          cols={{ lg: 12, md: 12, sm: 6, xs: 4 }}
          rowHeight={24}
          margin={[12, 12]}
          compactType={null}
          isResizable
          isDraggable={!linkingFrom}
          layouts={layouts}
          onLayoutChange={onLayoutChange}
          onDrag={onDrag}
          onResize={onResize}
          measureBeforeMount={false}
          draggableHandle=".drag-handle"
          draggableCancel="button, input, textarea, select, a, .nodrag, .react-resizable-handle"
        >
          {items.map(it => {
            const meta = registry.get(it.type)
            return (
              <div
                key={it.id}
                className="canvas-node h-full"
                data-node-id={it.id}
                onClick={linkingFrom ? (e) => { e.stopPropagation(); completeLinkTo(it.id) } : undefined}
              >
                <ComponentCard
                  id={it.id}
                  title={it.title || meta?.title || it.type}
                  onStartLink={handleStartLink}   // алерт «Режим связывания активен»
                >
                  <div className="nodrag">
                    {meta ? <meta.Render id={it.id} props={it.props} /> : 'Компонент не найден'}
                  </div>
                </ComponentCard>
              </div>
            )
          })}
        </ResponsiveGridLayout>
      </div>
    </div>
  )
}
