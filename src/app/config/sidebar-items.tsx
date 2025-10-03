import { Home, Type } from 'lucide-react'
import type { SidebarItem } from '@/app/types/sidebar'

export const sidebarItems: SidebarItem[] = [
  {
    id: 'home',
    title: 'Главная',
    href: '/',
    description: 'Стартовая панель',
    icon: <Home className="h-5 w-5" />, 
  },
  {
    id: 'typography',
    title: 'Типография',
    href: '/typography',
    description: 'Компоненты и шрифты',
    icon: <Type className="h-5 w-5" />, 
  },
]

export default sidebarItems
