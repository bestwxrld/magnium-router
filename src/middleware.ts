import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PUBLIC_ROUTES = new Set<string>(['/login'])
const SESSION_COOKIE = 'session'

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const session = request.cookies.get(SESSION_COOKIE)?.value
  const isPublic = PUBLIC_ROUTES.has(pathname)

  // 🔧 Больше НЕ редиректим с '/' на '/typography'
  // Если пользователь уже залогинен и идёт на /login — отправим на главную
  if (session && pathname === '/login') {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // Гость пытается зайти на приватный маршрут — отправляем на /login
  if (!session && !isPublic) {
    const url = new URL('/login', request.url)
    const redirectTo = pathname + (search || '')
    url.searchParams.set('redirect', redirectTo)
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|images|icons|assets).*)',
  ],
}
