'use client'

import React from 'react'
import { CanvasProvider } from './CanvasContext'
import { CanvasGrid } from './CanvasGrid'

export default function DraggableCanvas() {
  return (
    <CanvasProvider>
      <CanvasGrid />
    </CanvasProvider>
  )
}
