'use client'

import { Button } from '@/app/components/ui/Button'
import { useCanvas } from '@/app/components/ui/canvas/CanvasContext'
import { defineComponent } from '@/app/components/ui/canvas/registry'
import { Input } from '@/app/components/ui' 

function CounterRender({ id, props }: { id: string; props?: Record<string, unknown> }) {
  const { updateProps } = useCanvas()
  const n = Number(props?.value ?? 0)
  return (
    <div className="space-y-3">
      <div className="text-3xl font-bold">{n}</div>
      <div className="flex gap-2">
        <Button size="sm" onClick={() => updateProps(id, { value: n + 1 })}>+1</Button>
        <Button size="sm" variant="outline" onClick={() => updateProps(id, { value: 0 })}>Reset</Button>
      </div>
      <p className="text-xs opacity-70">Состояние меняем через Canvas API.</p>
    </div>
  )
}

function CounterEditor({
  props,
  onChange,
}: {
  id: string
  props?: Record<string, unknown>
  onChange: (patch: Record<string, unknown>) => void
}) {
  const value = String(props?.value ?? 0)
  return (
    <div className="flex items-center gap-2">
      <label className="text-sm opacity-70">Значение:</label>
      <div className="w-28">
        <Input
          inputMode="numeric"
          pattern="[0-9]*"
          value={value}
          onChange={(e) => onChange({ value: Number(e.target.value.replace(/\D/g, '')) || 0 })}
        />
      </div>
    </div>
  )
}

export const CounterWidget = defineComponent({
  type: 'counter',
  title: 'Счётчик',
  defaultSize: { w: 4, h: 5 },
  Render: CounterRender,
  Editor: CounterEditor,
})

export default CounterWidget
