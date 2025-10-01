import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PUBLIC_ROUTES = new Set<string>(['/login'])
const SESSION_COOKIE = 'session'

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const session = request.cookies.get(SESSION_COOKIE)?.value
  const isPublic = PUBLIC_ROUTES.has(pathname)

  if (session && pathname === '/') {
    const url = new URL('/typography', request.url)
    return NextResponse.redirect(url)
  }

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
