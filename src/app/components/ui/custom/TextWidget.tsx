'use client'

import { defineComponent } from '@/app/components/ui/canvas/registry'
import { Input } from '@/app/components/ui' 
import React from 'react'

function TextRender({ props }: { id: string; props?: Record<string, unknown> }) {
  const text = String(props?.text ?? 'Текст карточки')
  return <div className="text-sm leading-6 opacity-90">{text}</div>
}

function TextEditor({
  props,
  onChange,
}: {
  id: string
  props?: Record<string, unknown>
  onChange: (patch: Record<string, unknown>) => void
}) {
  return (
    <div className="flex items-center gap-2">
      <label className="text-sm opacity-70">Текст:</label>
      <Input
        value={String(props?.text ?? '')}
        onChange={(e) => onChange({ text: e.target.value })}
        placeholder="Введите текст…"
      />
    </div>
  )
}

export const TextWidget = defineComponent({
  type: 'text',
  title: 'Текст',
  defaultSize: { w: 6, h: 5 },
  Render: TextRender,
  Editor: TextEditor,
})

export default TextWidget
