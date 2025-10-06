'use client'

import { useEffect } from 'react'

export type DeviceDTO = {
  id: string
  ip: string
  host: string
  label: string
  rxMbps?: number
  txMbps?: number
  hasTrafficWidget: boolean
  blocked: boolean
  limits?: { up?: number; down?: number }
}

export interface DevicesApiLoaderProps {
  onData: (items: DeviceDTO[]) => void
  url?: string
}

function isAbortError(e: unknown): e is DOMException {
  return e instanceof DOMException && e.name === 'AbortError'
}

export default function DevicesApiLoader({ onData, url = '/api/devices' }: DevicesApiLoaderProps) {
  useEffect(() => {
    const ac = new AbortController()

    ;(async () => {
      try {
        const res = await fetch(url, { cache: 'no-store', signal: ac.signal })
        if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`)

        const json = (await res.json()) as DeviceDTO[]
        onData(json)
      } catch (e: unknown) {
        if (isAbortError(e)) return
        if (e instanceof Error) {
          console.error('Devices API failed', e)
        } else {
          console.error('Devices API failed', { error: e })
        }
      }
    })()

    return () => ac.abort()
  }, [onData, url])

  return null
}
