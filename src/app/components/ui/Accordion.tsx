'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'

export interface AccordionItem {
  id: string
  title: string
  imgSrc: string
  href: string
  children: React.ReactNode
}

interface AccordionProps {
  items: AccordionItem[]
}

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <div className="space-y-3">
      {items.map(item => {
        const open = openId === item.id
        return (
          <article
            key={item.id}
            className="rounded-xl border border-base shadow-sm 
                       bg-[color:var(--background)] text-[color:var(--foreground)] 
                       overflow-hidden transition-colors"
          >
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`${item.id}-content`}
              onClick={() => setOpenId(open ? null : item.id)}
              className="group w-full flex items-center justify-between px-4 md:px-6 py-4 md:py-5 
                         transition text-left cursor-pointer"
            >
              <span className="text-lg md:text-2xl font-bold leading-6">
                {item.title}
              </span>
              <ChevronDown
                className={`w-5 h-5 md:w-6 md:h-6 transition-transform 
                            ${open ? 'rotate-180' : 'group-hover:translate-y-0.5'} 
                            opacity-70`}
              />
            </button>
            <div
              id={`${item.id}-content`}
              className={`grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 px-4 md:px-6 pb-5 md:pb-6 
                          transition-all duration-300 ${
                            open ? 'opacity-100' : 'opacity-0 pointer-events-none h-0 md:h-auto hidden'
                          }`}
            >
              <div>
                <p className="text-sm md:text-base leading-6 opacity-80">
                  {item.children}
                </p>
                <div className="mt-4">
                  <Link
                    href={item.href}
                    className="px-3 py-1.5 rounded-lg bg-brand text-[var(--brand-foreground)] 
                               text-sm hover:brightness-95 cursor-pointer transition"
                  >
                    Подробнее
                  </Link>
                </div>
              </div>
              <div>
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden">
                  <Image
                    src={item.imgSrc}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
