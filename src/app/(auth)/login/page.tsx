'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Card, CardContent, CardHeader, CardTitle, Input } from '@/app/components/ui'
import { ChevronDown, Moon, Sun } from 'lucide-react'
import PageArcTransition from '@/app/components/ui/PageArcTransition'

type AuthMethod = 'password' | 'pin' | 'app'

export default function LoginPage() {
  const [modeAuth, setModeAuth] = useState<'login' | 'register'>('login')
  const [method, setMethod] = useState<AuthMethod>('password')

  // поля логина
  const [password, setPassword] = useState('')
  const [pin, setPin] = useState('')

  // поля регистрации
  const [regEmail, setRegEmail] = useState('')
  const [regPassword, setRegPassword] = useState('')
  const [regConfirm, setRegConfirm] = useState('')

  const [loading, setLoading] = useState(false)
  const [selectOpen, setSelectOpen] = useState(false)
  const [overlay, setOverlay] = useState(false)
  const router = useRouter()

  // Заглушки (для входа)
  const PASSWORD_STUB = '123456'
  const PIN_STUB = '1234'

  // Валидация логина (заглушечная)
  const isLoginDisabled = useMemo(() => {
    if (method === 'password') return password !== PASSWORD_STUB
    if (method === 'pin') return pin !== PIN_STUB
    if (method === 'app') return false
    return true
  }, [method, password, pin])

  // Простейшая валидация регистрации (без реального бэкенда)
  const isValidEmail = (v: string) => /\S+@\S+\.\S+/.test(v)
  const isRegisterDisabled = useMemo(() => {
    return !isValidEmail(regEmail) || regPassword.length < 6 || regPassword !== regConfirm
  }, [regEmail, regPassword, regConfirm])

  const setDemoSession = () => {
    document.cookie = `session=stub; Path=/; Max-Age=${60 * 60 * 24}; SameSite=Lax`
  }

  const goTypography = () => {
    sessionStorage.setItem('arc-exit', '1')
    router.replace('/typography')
  }

  const startTransitionAndGo = () => {
    setLoading(true)
    setDemoSession()
    setOverlay(true) // запускаем дугу
  }

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (
      (method === 'password' && password === PASSWORD_STUB) ||
      (method === 'pin' && pin === PIN_STUB) ||
      method === 'app'
    ) {
      startTransitionAndGo()
    }
  }

  const handlePush = () => {
    // «Мобильное приложение» — сразу «успех»
    startTransitionAndGo()
  }

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Имитация регистрации (валидация уже в isRegisterDisabled)
    startTransitionAndGo()
  }

  return (
    <>
      {/* АНИМАЦИЮ НЕ ТРОГАЛ */}
      <PageArcTransition
        active={overlay}
        onComplete={goTypography}
        variant="grow"
        title="Добро пожаловать"
      />

      <main className="w-full">
        <Card className="w-full max-w-md mx-auto overflow-hidden rounded-2xl bg-[color:var(--background)] drop-shadow-2xl shadow-black/30">
          <CardHeader className="relative">
            <CardTitle className="text-center text-2xl">
              {modeAuth === 'login' ? 'Вход в систему' : 'Регистрация'}
            </CardTitle>
            <div className="absolute right-3 top-3">
              <ThemeToggle />
            </div>
          </CardHeader>

          <CardContent className="space-y-5 py-6">
            {modeAuth === 'login' ? (
              <>
                {/* --- ФОРМА ЛОГИНА --- */}
                {method === 'password' && (
                  <div>
                    <label htmlFor="password" className="mb-2 block text-sm opacity-80">
                      Пароль (заглушка: 123456)
                    </label>
                    <Input
                      id="password"
                      type="password"
                      autoComplete="current-password"
                      placeholder="Введите пароль"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="bg-[color:var(--background)] text-[color:var(--foreground)] border-none shadow-md rounded-xl placeholder-[color:var(--foreground)]/60 focus:ring-2 focus:ring-[color:var(--brand)]/40"
                    />
                  </div>
                )}

                {method === 'pin' && (
                  <div>
                    <label htmlFor="pin" className="mb-2 block text-sm opacity-80">
                      PIN-код (заглушка: 1234)
                    </label>
                    <Input
                      id="pin"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      placeholder="Введите пин-код"
                      value={pin}
                      onChange={e => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className="tracking-widest text-center bg-[color:var(--background)] text-[color:var(--foreground)] border-none shadow-md rounded-xl placeholder-[color:var(--foreground)]/60 focus:ring-2 focus:ring-[color:var(--brand)]/40"
                    />
                  </div>
                )}

                {method === 'app' && (
                  <p className="text-sm opacity-80 text-center">
                    Откройте мобильное приложение и подтвердите вход.
                  </p>
                )}

                <div className="space-y-2">
                  <label htmlFor="method" className="block text-sm opacity-80">
                    Способ авторизации
                  </label>
                  <div className="relative">
                    <select
                      id="method"
                      value={method}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                        const value = e.target.value as AuthMethod
                        setMethod(value)
                        ;(e.target as HTMLSelectElement).blur()
                      }}
                      onFocus={() => setSelectOpen(true)}
                      onBlur={() => setSelectOpen(false)}
                      className="w-full appearance-none rounded-xl bg-[color:var(--background)] text-[color:var(--foreground)] shadow-md px-3 py-2 pr-9 text-sm outline-none focus:ring-2 focus:ring-[color:var(--brand)]/40"
                    >
                      <option value="password">Пароль</option>
                      <option value="pin">PIN</option>
                      <option value="app">Мобильное приложение</option>
                    </select>
                    <ChevronDown
                      className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 transition-transform duration-300 ${
                        selectOpen ? 'rotate-180' : ''
                      } opacity-60`}
                    />
                  </div>
                </div>

                {method === 'app' ? (
                  <Button
                    type="button"
                    onClick={handlePush}
                    disabled={loading}
                    className="w-full h-11 rounded-xl bg-brand text-[var(--brand-foreground)] shadow-md cursor-pointer"
                  >
                    {loading ? <Spinner /> : 'Отправить пуш-уведомление'}
                  </Button>
                ) : (
                  <form onSubmit={handleLoginSubmit}>
                    <Button
                      type="submit"
                      disabled={isLoginDisabled || loading}
                      className="w-full h-11 rounded-xl bg-brand text-[var(--brand-foreground)] shadow-md cursor-pointer"
                    >
                      {loading ? <Spinner /> : 'Войти'}
                    </Button>
                  </form>
                )}

                <p className="text-center text-sm opacity-80">
                  Нет аккаунта?{' '}
                  <button
                    type="button"
                    onClick={() => setModeAuth('register')}
                    className="text-brand hover:underline cursor-pointer"
                  >
                    Зарегистрироваться
                  </button>
                </p>
              </>
            ) : (
              <>
                {/* --- ФОРМА РЕГИСТРАЦИИ --- */}
                <div className="space-y-4">
                  <div>
                    <label htmlFor="reg-email" className="mb-2 block text-sm opacity-80">
                      Email
                    </label>
                    <Input
                      id="reg-email"
                      type="email"
                      placeholder="you@example.com"
                      value={regEmail}
                      onChange={e => setRegEmail(e.target.value)}
                      className="bg-[color:var(--background)] text-[color:var(--foreground)] border-none shadow-md rounded-xl placeholder-[color:var(--foreground)]/60 focus:ring-2 focus:ring-[color:var(--brand)]/40"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-pass" className="mb-2 block text-sm opacity-80">
                      Пароль (мин. 6 символов)
                    </label>
                    <Input
                      id="reg-pass"
                      type="password"
                      placeholder="Введите пароль"
                      value={regPassword}
                      onChange={e => setRegPassword(e.target.value)}
                      className="bg-[color:var(--background)] text-[color:var(--foreground)] border-none shadow-md rounded-xl placeholder-[color:var(--foreground)]/60 focus:ring-2 focus:ring-[color:var(--brand)]/40"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-confirm" className="mb-2 block text-sm opacity-80">
                      Подтверждение пароля
                    </label>
                    <Input
                      id="reg-confirm"
                      type="password"
                      placeholder="Повторите пароль"
                      value={regConfirm}
                      onChange={e => setRegConfirm(e.target.value)}
                      className="bg-[color:var(--background)] text-[color:var(--foreground)] border-none shadow-md rounded-xl placeholder-[color:var(--foreground)]/60 focus:ring-2 focus:ring-[color:var(--brand)]/40"
                    />
                  </div>
                </div>

                <form onSubmit={handleRegisterSubmit} className="pt-2">
                  <Button
                    type="submit"
                    disabled={isRegisterDisabled || loading}
                    className="w-full h-11 rounded-xl bg-brand text-[var(--brand-foreground)] shadow-md cursor-pointer"
                  >
                    {loading ? <Spinner /> : 'Зарегистрироваться'}
                  </Button>
                </form>

                <p className="text-center text-sm opacity-80">
                  Уже есть аккаунт?{' '}
                  <button
                    type="button"
                    onClick={() => setModeAuth('login')}
                    className="text-brand hover:underline cursor-pointer"
                  >
                    Войти
                  </button>
                </p>
              </>
            )}
          </CardContent>
        </Card>
      </main>
    </>
  )
}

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
      className="inline-flex items-center gap-2 rounded-full shadow-md bg-[color:var(--background)]/80 px-3 py-1 text-xs backdrop-blur hover:brightness-95 cursor-pointer"
    >
      {mode === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      <span className="hidden sm:inline">{mode === 'dark' ? 'Тёмная' : 'Светлая'}</span>
    </button>
  )
}

function Spinner() {
  return (
    <span className="inline-flex items-center gap-2">
      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="4" />
      </svg>
      <span>Загрузка…</span>
    </span>
  )
}
