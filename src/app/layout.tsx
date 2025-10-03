import './globals.css'
import 'react-grid-layout/css/styles.css'
import 'react-resizable/css/styles.css'
import Providers from './providers'
import { sans, mono } from './fonts'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Frontend Starter',
  description: 'Next.js + Tailwind v4 + Auth + Query + Sonner',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-dvh bg-[--color-background] text-[--color-foreground]">
        <Providers>
          <main className="min-h-dvh">{children}</main>
        </Providers>
      </body>
    </html>
  )
}
