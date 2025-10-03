'use client'

import React from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/app/components/ui/Card'
import { Button } from '@/app/components/ui/Button'
import { Minus, Plus, X, Pencil, Link2 } from 'lucide-react'
import { useCanvas } from './CanvasContext'
import type { CanvasId } from '@/app/types/canvas'

type Props = {
  id: CanvasId
  title: string
  children: React.ReactNode
  onStartLink?: (fromId: CanvasId) => void
}

export default function ComponentCard({ id, title, children, onStartLink }: Props) {
  const { toggleCollapse, removeComponent, items, renameComponent } = useCanvas()
  const item = items.find(i => i.id === id)
  const collapsed = item?.collapsed ?? false

  const [editingTitle, setEditingTitle] = React.useState(false)
  const [nextTitle, setNextTitle] = React.useState(title)
  const saveTitle = () => {
    const v = nextTitle.trim()
    if (v && v !== title) renameComponent(id, v)
    setEditingTitle(false)
  }

  const HeaderActions = (
    <div className="flex items-center gap-1">
      {onStartLink && (
        <Button
          size="sm"
          variant="ghost"
          className="h-7 px-2 cursor-pointer nodrag"
          title="Связать с другой карточкой"
          onClick={(e) => {
            e.stopPropagation()
            onStartLink(id)
          }}
        >
          <Link2 className="h-4 w-4" />
        </Button>
      )}
      <Button
        size="sm"
        variant="ghost"
        className="h-7 px-2 cursor-pointer"
        title={collapsed ? 'Развернуть' : 'Свернуть'}
        onClick={(e) => {
          e.stopPropagation()
          toggleCollapse(id)
        }}
      >
        {collapsed ? <Plus className="h-4 w-4" /> : <Minus className="h-4 w-4" />}
      </Button>
      <Button
        size="sm"
        variant="ghost"
        className="h-7 px-2 cursor-pointer"
        title="Удалить"
        onClick={(e) => {
          e.stopPropagation()
          removeComponent(id)
        }}
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  )

  if (collapsed) {
    return (
      <Card className="h-full flex flex-col overflow-hidden">
        <CardHeader className="drag-handle cursor-grab active:cursor-grabbing select-none flex items-center justify-between py-2 px-3">
          <CardTitle className="text-sm font-semibold truncate">{title}</CardTitle>
          {HeaderActions}
        </CardHeader>
      </Card>
    )
  }

  return (
    <Card className="h-full flex flex-col overflow-hidden">
      <CardHeader className="drag-handle cursor-grab active:cursor-grabbing select-none flex items-center justify-between py-2 px-3">
        <div className="flex items-center gap-2">
          {editingTitle ? (
            <input
              autoFocus
              className="nodrag h-8 rounded-md px-2 text-sm bg-[color:var(--input-bg)] text-[color:var(--input-fg)] border border-[color:var(--input-border)] focus:border-[color:var(--brand)] outline-none"
              value={nextTitle}
              onChange={(e) => setNextTitle(e.target.value)}
              onBlur={saveTitle}
              onKeyDown={(e) => {
                if (e.key === 'Enter') saveTitle()
                if (e.key === 'Escape') {
                  setNextTitle(title)
                  setEditingTitle(false)
                }
              }}
            />
          ) : (
            <CardTitle
              className="text-sm font-semibold truncate nodrag cursor-text"
              onDoubleClick={(e) => {
                e.stopPropagation()
                setEditingTitle(true)
              }}
              title="Двойной клик — переименовать"
            >
              {title}
            </CardTitle>
          )}

          {!editingTitle && (
            <Button
              size="sm"
              variant="ghost"
              className="h-7 px-2 cursor-pointer nodrag"
              title="Переименовать"
              onClick={(e) => {
                e.stopPropagation()
                setEditingTitle(true)
              }}
            >
              <Pencil className="h-4 w-4" />
            </Button>
          )}
        </div>

        {HeaderActions}
      </CardHeader>

      <CardContent className="flex-1 overflow-auto p-3 nodrag">{children}</CardContent>
    </Card>
  )
}
