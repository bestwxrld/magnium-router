'use client'

import React, { createContext, useContext, useMemo } from 'react'
import type { RegistryComponent } from '@/app/types/canvas'

type RegistryMap = Map<string, RegistryComponent>

interface RegistryValue {
  map: RegistryMap
  get: (type: string) => RegistryComponent | undefined
}

const RegistryCtx = createContext<RegistryValue | null>(null)

export function RegistryProvider({
  components,
  children,
}: {
  components: RegistryComponent[]
  children: React.ReactNode
}) {
  const map = useMemo<RegistryMap>(() => {
    const m = new Map<string, RegistryComponent>()
    for (const c of components) m.set(c.type, c)
    return m
  }, [components])

  const value = useMemo<RegistryValue>(() => ({ map, get: (t) => map.get(t) }), [map])

  return React.createElement(RegistryCtx.Provider, { value }, children as React.ReactNode)
}

export function useRegistry(): RegistryValue {
  const ctx = useContext(RegistryCtx)
  if (!ctx) throw new Error('RegistryProvider is missing')
  return ctx
}

export function defineComponent<T extends RegistryComponent>(def: T): T {
  return def
}
