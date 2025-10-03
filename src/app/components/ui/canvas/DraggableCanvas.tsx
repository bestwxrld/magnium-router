'use client'

import React from 'react'
import { CanvasProvider } from './CanvasContext'
import { CanvasGrid } from './CanvasGrid'

/**
 * Корневой контейнер канваса: провайдер и сетка.
 * SeedIfEmpty больше не используется — холст всегда пустой по умолчанию.
 */
export default function DraggableCanvas() {
  return (
    <CanvasProvider>
      <CanvasGrid />
    </CanvasProvider>
  )
}
