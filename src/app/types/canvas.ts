import type { ComponentType } from 'react'
import type { Layouts } from 'react-grid-layout'

export type CanvasId = string
export type ComponentTypeId = string

export type CanvasItem = {
  id: CanvasId
  type: ComponentTypeId
  title: string
  props?: Record<string, unknown>
  collapsed?: boolean
  lastH?: number
}

export type Link = { id: string; from: CanvasId; to: CanvasId }

/* Компонент реестра */
export type RegistryComponent = {
  type: ComponentTypeId
  title?: string
  defaultSize?: { w: number; h: number }
  Render: ComponentType<{ id: CanvasId; props?: Record<string, unknown> }>
  /* Редактор свойств для карточки */
  Editor?: ComponentType<{
    id: CanvasId
    props?: Record<string, unknown>
    onChange: (patch: Record<string, unknown>) => void
  }>
}

export type CanvasState = {
  items: CanvasItem[]
  layouts: Layouts
  links: Link[]
}

export type CanvasActions = {
  addComponent: (
    type: ComponentTypeId,
    opts?: { title?: string; props?: Record<string, unknown> }
  ) => CanvasId
  removeComponent: (id: CanvasId) => void
  toggleCollapse: (id: CanvasId) => void
  /* Переименовать карточку */
  renameComponent: (id: CanvasId, title: string) => void
  /* Частично обновить props конкретной карточки */
  updateProps: (id: CanvasId, patch: Record<string, unknown>) => void
  link: (a: CanvasId, b: CanvasId) => void
  unlink: (linkId: string) => void
  setLayouts: (layouts: Layouts) => void
  /* Полный сброс канваса + localStorage */
  clearCanvas: () => void
}

export type CanvasAPI = CanvasState & CanvasActions
