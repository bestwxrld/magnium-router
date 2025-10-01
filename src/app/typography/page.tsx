'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Tabs,
  type Tab,
  Accordion,
  AccordionRow,
  Badge,
  Alert,
} from '@/app/components/ui'
import { Moon, Sun } from 'lucide-react'
import PageArcTransition from '@/app/components/ui/PageArcTransition'

export default function TypographyPage() {
  const items = [
    { name: 'Display 1', cls: 'text-5xl font-extrabold tracking-tight' },
    { name: 'Title 1', cls: 'text-3xl font-semibold' },
    { name: 'Body', cls: 'text-base' },
    { name: 'Caption', cls: 'text-sm opacity-80' },
  ]

  const [tab, setTab] = useState('typography')
  const tabs: Tab[] = [
    { id: 'typography', label: 'Типографика' },
    { id: 'components', label: 'Компоненты' },
    { id: 'dropdowns', label: 'Выпадающие' },
    { id: 'notifications', label: 'Уведомления' },
  ]

  // Показать увод-вверх при первом показе после логина
  const [exitActive, setExitActive] = useState(false)
  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem('arc-exit') === '1') {
      sessionStorage.removeItem('arc-exit')
      setExitActive(true)
      const t = setTimeout(() => setExitActive(false), 3000 + 250)
      return () => clearTimeout(t)
    }
  }, [])

  return (
    <>
      {/* Слой «уезжает вверх дугой» (без текста) */}
      <PageArcTransition
        active={exitActive}
        variant="slideUpArc"
        durationMs={2200}
        showTitle={true}
  title="Добро пожаловать"
      />

      <section className="relative space-y-8 text-[color:var(--foreground)]">
        <div className="absolute right-0 top-0">
          <ThemeToggle />
        </div>

        <h1 className="text-5xl font-extrabold tracking-tight text-brand">Heading 1</h1>
        <p className="text-[color:var(--foreground)]/70">Абзац, цвета и шрифты берутся из токенов.</p>

        <div className="grid grid-cols-1 gap-6">
          {items.map(t => (
            <div
              key={t.name}
              className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)]/90 p-5 shadow-sm"
            >
              <div className="text-xs uppercase opacity-60">{t.name}</div>
              <div className={t.cls} style={{ fontFamily: 'var(--font-geist-sans)' }}>
                Пример текста
              </div>
            </div>
          ))}
        </div>

        <Tabs tabs={tabs} defaultId={tab} onChange={setTab} />

        {tab === 'components' && (
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Buttons</CardTitle>
              </CardHeader>
              <CardContent className="flex gap-3 flex-wrap">
                <Button>Primary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button size="sm">Small</Button>
                <Button size="lg">Large</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Badges</CardTitle>
              </CardHeader>
              <CardContent className="flex gap-2 flex-wrap">
                <Badge>123</Badge>
                <Badge className="bg-[color:var(--brand)]/10 text-[color:var(--brand)] border-[color:var(--brand)]/30">
                  123
                </Badge>
                <Badge className="bg-[color:var(--foreground)]/5 text-[color:var(--foreground)]/80 border-[color:var(--foreground)]/10">
                  1212
                </Badge>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Alerts</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 md:grid-cols-2">
                <Alert variant="info">Информационное уведомление</Alert>
                <Alert variant="success">Успешно выполнено</Alert>
                <Alert variant="warning">Обратите внимание</Alert>
                <Alert variant="error">Произошла ошибка</Alert>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Cards</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6 md:grid-cols-2 p-6">
                <Card className="p-4">
                  <div className="text-base md:text-lg font-semibold mb-2">Заголовок</div>
                  <p className="text-sm md:text-base text-[color:var(--foreground)]/70">
                    Базовая карточка на токенах. Текст адаптируется под тему.
                  </p>
                  <div className="pt-3">
                    <Button variant="outline" size="sm">
                      Действие
                    </Button>
                  </div>
                </Card>
                <Card className="p-4">
                  <div className="text-base md:text-lg font-semibold mb-2">Заголовок 2</div>
                  <p className="text-sm md:text-base text-[color:var(--foreground)]/70">
                    Ещё один пример карточки с кнопкой.
                  </p>
                  <div className="pt-3">
                    <Button size="sm">Сохранить</Button>
                  </div>
                </Card>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tabs</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <Tabs
                  tabs={[
                    { id: 'one', label: 'Один' },
                    { id: 'two', label: 'Два' },
                  ]}
                  defaultId="one"
                  onChange={() => {}}
                />
              </CardContent>
            </Card>
          </div>
        )}

        {tab === 'dropdowns' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Accordion (список)</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <Accordion
                  items={[
                    { id: 'magniumos', title: 'MagniumOS', imgSrc: '/MAGNIUM_PCB.png', href: '/magniumos', children: '-' },
                    { id: 'cloud', title: 'Magnium Cloud', imgSrc: '/MAGNIUM_PCB.png', href: '/cloud', children: '-' },
                    { id: 'magcard', title: 'Magcard', imgSrc: '/MAGNIUM_PCB.png', href: '/magcard', children: '-' },
                  ]}
                />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>AccordionRow (единичный)</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <AccordionRow id="magnium" title="Magnium" imgSrc="/MAGNIUM_PCB.png" href="/magnium">
                  -
                </AccordionRow>
              </CardContent>
            </Card>
          </div>
        )}

        {tab === 'notifications' && (
          <Card>
            <CardHeader>
              <CardTitle>Проверка уведомлений</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3 p-6">
              <Button onClick={() => toast.success('успешно')}>Success</Button>
              <Button variant="outline" onClick={() => toast.error('ошибка')}>
                Error
              </Button>
              <Button variant="ghost" onClick={() => toast.warning('Информация')}>
                Info
              </Button>
            </CardContent>
          </Card>
        )}
      </section>
    </>
  )
}

/** Переключатель темы — управляет data-theme на <html> */
function ThemeToggle() {
  const [mode, setMode] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    const saved = (localStorage.getItem('theme') as 'light' | 'dark' | null)
    if (saved) {
      document.documentElement.setAttribute('data-theme', saved)
      setMode(saved)
      return
    }
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
    const initial: 'light' | 'dark' = prefersDark ? 'dark' : 'light'
    document.documentElement.setAttribute('data-theme', initial)
    setMode(initial)
  }, [])

  const toggle = () => {
    const next = mode === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem('theme', next)
    setMode(next)
  }

  return (
    <button
      type="button"
      aria-label="Переключить тему"
      onClick={toggle}
      className="inline-flex items-center gap-2 rounded-full shadow-md bg-[color:var(--card-bg)]/90 px-3 py-1 text-xs backdrop-blur hover:brightness-95 cursor-pointer"
    >
      {mode === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      <span className="hidden sm:inline">{mode === 'dark' ? 'Тёмная' : 'Светлая'}</span>
    </button>
  )
}
