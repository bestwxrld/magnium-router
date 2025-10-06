import { Home, Type, Network } from 'lucide-react'
import type { SidebarItem } from '@/app/types/sidebar'

const sidebarItems: SidebarItem[] = [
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
    description: 'Демо типографики',
    icon: <Type className="h-5 w-5" />,
  },
  {
    id: 'network',
    title: 'Сеть / Устройства',
    href: '/network',
    description: 'Таблица устройств сети',
    icon: <Network className="h-5 w-5" />,
  },
]

export default sidebarItems
