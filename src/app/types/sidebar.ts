import type { ReactNode } from 'react'

export type SidebarItem = {
  id: string
  title: string
  href: string
  icon?: ReactNode
  description?: string
}