declare module 'react-grid-layout' {
    import * as React from 'react'
  
    export interface Layout {
      i: string
      x: number
      y: number
      w: number
      h: number
      minW?: number
      maxW?: number
      minH?: number
      maxH?: number
      isDraggable?: boolean
      isResizable?: boolean
      static?: boolean
    }
  
    export interface Layouts {
      [breakpoint: string]: Layout[]
    }
  
    export interface ResponsiveProps {
      className?: string
      breakpoints: Record<string, number>
      cols: Record<string, number>
      rowHeight: number
      margin?: [number, number]
      compactType?: 'vertical' | 'horizontal' | null
      isResizable?: boolean
      isDraggable?: boolean
      layouts: Layouts
      onLayoutChange?: (currentLayout: Layout[], allLayouts: Layouts) => void
      measureBeforeMount?: boolean
      draggableCancel?: string
      children?: React.ReactNode
    }
  
    export const Responsive: React.ComponentType<ResponsiveProps>
  
    export function WidthProvider<T extends object>(
      Comp: React.ComponentType<T>
    ): React.ComponentType<T>
  }