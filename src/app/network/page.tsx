'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import sidebarItems from '@/app/config/sidebar-items'
import LayoutShell from '@/app/components/ui/layout/LayoutShell'
import { Card, CardContent, CardHeader, CardTitle, Button, Badge, Alert } from '@/app/components/ui'
import { Input } from '@/app/components/ui/Input'
import { Lock, LockOpen, Wifi, ArrowLeft, ArrowRight } from 'lucide-react'
import lottie, { AnimationItem } from 'lottie-web'

// раскомментить когда появится апи
// import DevicesApiLoader, { type DeviceDTO } from '@/app/components/network/DevicesApiLoader'

type Device = {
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

function rand(min: number, max: number) {
  return Math.round(min + Math.random() * (max - min))
}
function makeFakeDevices(count: number): Device[] {
  const out: Device[] = []
  for (let i = 0; i < count; i++) {
    const id = `dev-${i + 1}`
    const ip = `192.168.${rand(0, 3)}.${rand(2, 254)}`
    const host = `host-${rand(100, 999)}`
    const label = `Устройство ${i + 1}`
    const hasWidget = Math.random() > 0.2
    out.push({
      id,
      ip,
      host,
      label,
      rxMbps: hasWidget ? rand(0, 200) : undefined,
      txMbps: hasWidget ? rand(0, 200) : undefined,
      hasTrafficWidget: hasWidget,
      blocked: false,
      limits: undefined,
    })
  }
  return out
}

function TrafficWidget({ rx, tx }: { rx?: number; tx?: number }) {
  if (rx == null && tx == null) return null
  return (
    <div className="inline-flex items-center gap-2 rounded-md border border-[color:var(--card-border)] bg-[color:var(--card-bg)] px-2 py-1 text-xs">
      <span className="inline-flex items-center gap-1">
        <span className="h-2 w-2 rounded-full bg-green-500/70" />
        in: {rx ?? 0} Mbps
      </span>
      <span className="inline-flex items-center gap-1">
        <span className="h-2 w-2 rounded-full bg-blue-500/70" />
        out: {tx ?? 0} Mbps
      </span>
    </div>
  )
}

function LoaderOverlay({ id }: { id: string }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const inst = useRef<AnimationItem | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        const res = await fetch('/gears-lottie-animation.json', { cache: 'force-cache' })
        if (!res.ok) throw new Error('not ok')
        const data = await res.json()
        if (!alive || !ref.current) return
        inst.current?.destroy()
        inst.current = lottie.loadAnimation({
          container: ref.current,
          renderer: 'svg',
          loop: true,
          autoplay: true,
          animationData: data,
          rendererSettings: {
            preserveAspectRatio: 'xMidYMid meet',
            progressiveLoad: true,
            hideOnTransparent: false,
          },
        })
      } catch {
        setFailed(true)
      }
    })()
    return () => {
      alive = false
      inst.current?.destroy()
      inst.current = null
    }
  }, [id])

  return (
    <div className="absolute inset-0 z-[90] grid place-items-center bg-[color:var(--card-bg)]/85 backdrop-blur-sm">
      {failed ? (
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-[color:var(--brand)] border-t-transparent" />
      ) : (
        <div ref={ref} style={{ width: 160, height: 160 }} />
      )}
    </div>
  )
}

// Маппер для DTO → Device (используется вместе с DevicesApiLoader)
function toDevice(dto: {
  id: string
  ip: string
  host: string
  label: string
  rxMbps?: number
  txMbps?: number
  hasTrafficWidget: boolean
  blocked: boolean
  limits?: { up?: number; down?: number }
}): Device {
  return { ...dto }
}

export default function NetworkDevicesPage() {
  const [data, setData] = useState<Device[]>(() => makeFakeDevices(87))
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(12)
  const [animKey, setAnimKey] = useState(0)
  const [arrowLoading, setArrowLoading] = useState(false)

  useEffect(() => {
    setPage(1)
  }, [query, pageSize])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return data
    return data.filter(d => [d.ip, d.host, d.label].some(v => v.toLowerCase().includes(q)))
  }, [data, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const sliceStart = (currentPage - 1) * pageSize
  const sliceEnd = sliceStart + pageSize
  const pageItems = filtered.slice(sliceStart, sliceEnd)

  const goPage = (next: number) => {
    if (next < 1 || next > totalPages) return
    setArrowLoading(true)
    setTimeout(() => {
      setAnimKey(k => k + 1)
      setPage(next)
      setArrowLoading(false)
    }, 700)
  }

  const toggleBlock = (id: string) => {
    setData(prev => prev.map(d => (d.id === id ? { ...d, blocked: !d.blocked } : d)))
  }
  const rename = (id: string, title: string) => {
    setData(prev => prev.map(d => (d.id === id ? { ...d, label: title } : d)))
  }
  const setLimits = (id: string, up?: number, down?: number) => {
    setData(prev => prev.map(d => (d.id === id ? { ...d, limits: { up, down } } : d)))
  }

  return (
    <LayoutShell sidebarItems={sidebarItems}>
      {/* Включите это, когда будет готов API:
      <DevicesApiLoader
        onData={(arr: DeviceDTO[]) => {
          setData(arr.map(toDevice))
          setPage(1)
        }}
      />
      */}

      <div className="mx-auto max-w-7xl px-2 md:px-4">
        <div className="mb-5 grid gap-3 md:flex md:items-end md:justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-bold">Сеть / Устройства</h1>
            <p className="text-sm opacity-70">Полнотекстовый поиск, блокировка и ограничение скорости</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Input
              placeholder="Поиск по IP / имени / метке…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-72"
            />
            <select
              value={pageSize}
              onChange={e => setPageSize(Number(e.target.value))}
              className="h-10 rounded-xl border border-[color:var(--input-border)] bg-[color:var(--input-bg)] px-2 text-sm"
            >
              <option value={8}>8 / стр.</option>
              <option value={12}>12 / стр.</option>
              <option value={20}>20 / стр.</option>
              <option value={32}>32 / стр.</option>
            </select>
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <div className="text-sm opacity-70">
            Найдено: {filtered.length} • Страница {currentPage} из {totalPages}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => goPage(currentPage - 1)}
              disabled={arrowLoading || currentPage <= 1}
              className="cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <Button
              onClick={() => goPage(currentPage + 1)}
              disabled={arrowLoading || currentPage >= totalPages}
              className="cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div key={animKey} className={`grid gap-3 md:gap-4 ${arrowLoading ? 'opacity-50' : 'animate-fade'}`}>
          <div className="hidden md:block relative">
            <Card className="overflow-hidden">
              <CardHeader className="py-3">
                <CardTitle className="text-base">Устройства</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead className="bg-[color:var(--card-bg)] sticky top-0">
                      <tr className="text-left">
                        <th className="px-4 py-3 w-[46px]"></th>
                        <th className="px-4 py-3">IP</th>
                        <th className="px-4 py-3">Хост</th>
                        <th className="px-4 py-3">Метка</th>
                        <th className="px-4 py-3">Состояние сети</th>
                        <th className="px-4 py-3">Ограничения</th>
                        <th className="px-4 py-3 text-right">Действия</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pageItems.map(d => (
                        <tr key={d.id} className="border-t border-[color:var(--card-border)]">
                          <td className="px-4 py-3">
                            <Wifi className="h-4 w-4 opacity-70" />
                          </td>
                          <td className="px-4 py-3 tabular-nums">{d.ip}</td>
                          <td className="px-4 py-3">{d.host}</td>
                          <td className="px-4 py-3">
                            <input
                              value={d.label}
                              onChange={e => rename(d.id, e.target.value)}
                              className="h-9 w-56 rounded-md border border-[color:var(--input-border)] bg-[color:var(--input-bg)] px-2 text-sm outline-none"
                            />
                          </td>
                          <td className="px-4 py-3">
                            {d.hasTrafficWidget ? (
                              <TrafficWidget rx={d.rxMbps} tx={d.txMbps} />
                            ) : (
                              <Badge className="opacity-60">нет данных</Badge>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                min={0}
                                placeholder="up"
                                value={d.limits?.up ?? ''}
                                onChange={e =>
                                  setLimits(d.id, e.target.value ? Number(e.target.value) : undefined, d.limits?.down)
                                }
                                className="h-9 w-20 rounded-md border border-[color:var(--input-border)] bg-[color:var(--input-bg)] px-2 text-sm outline-none"
                              />
                              <span className="opacity-60 text-xs">/</span>
                              <input
                                type="number"
                                min={0}
                                placeholder="down"
                                value={d.limits?.down ?? ''}
                                onChange={e =>
                                  setLimits(d.id, d.limits?.up, e.target.value ? Number(e.target.value) : undefined)
                                }
                                className="h-9 w-24 rounded-md border border-[color:var(--input-border)] bg-[color:var(--input-bg)] px-2 text-sm outline-none"
                              />
                              <span className="text-xs opacity-70">Mbps</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <Button
                              variant={d.blocked ? 'outline' : 'solid'}
                              onClick={() => toggleBlock(d.id)}
                              className="h-9 cursor-pointer"
                              title={d.blocked ? 'Разблокировать' : 'Заблокировать'}
                            >
                              {d.blocked ? <LockOpen className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                            </Button>
                          </td>
                        </tr>
                      ))}
                      {pageItems.length === 0 && (
                        <tr>
                          <td colSpan={7} className="px-4 py-8">
                            <Alert variant="warning">Ничего не найдено по запросу «{query}»</Alert>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {arrowLoading && <LoaderOverlay id="desktop" />}
          </div>

          <div className="md:hidden relative space-y-3">
            {pageItems.map(d => (
              <Card key={d.id}>
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">{d.label}</div>
                    <Button
                      variant={d.blocked ? 'outline' : 'solid'}
                      onClick={() => toggleBlock(d.id)}
                      className="h-9 cursor-pointer"
                      title={d.blocked ? 'Разблокировать' : 'Заблокировать'}
                    >
                      {d.blocked ? <LockOpen className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="opacity-70">IP</div>
                    <div className="tabular-nums">{d.ip}</div>
                    <div className="opacity-70">Хост</div>
                    <div>{d.host}</div>
                    <div className="opacity-70">Сеть</div>
                    <div>
                      {d.hasTrafficWidget ? (
                        <TrafficWidget rx={d.rxMbps} tx={d.txMbps} />
                      ) : (
                        <Badge className="opacity-60">нет данных</Badge>
                      )}
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <input
                      value={d.label}
                      onChange={e => rename(d.id, e.target.value)}
                      className="h-10 rounded-md border border-[color:var(--input-border)] bg-[color:var(--input-bg)] px-2 text-sm outline-none"
                      placeholder="Метка"
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={0}
                        placeholder="up"
                        value={d.limits?.up ?? ''}
                        onChange={e =>
                          setLimits(d.id, e.target.value ? Number(e.target.value) : undefined, d.limits?.down)
                        }
                        className="h-9 w-24 rounded-md border border-[color:var(--input-border)] bg-[color:var(--input-bg)] px-2 text-sm outline-none"
                      />
                      <span className="opacity-60 text-xs">/</span>
                      <input
                        type="number"
                        min={0}
                        placeholder="down"
                        value={d.limits?.down ?? ''}
                        onChange={e =>
                          setLimits(d.id, d.limits?.up, e.target.value ? Number(e.target.value) : undefined)
                        }
                        className="h-9 w-28 rounded-md border border-[color:var(--input-border)] bg-[color:var(--input-bg)] px-2 text-sm outline-none"
                      />
                      <span className="text-xs opacity-70">Mbps</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {arrowLoading && <LoaderOverlay id="mobile" />}

            {pageItems.length === 0 && <Alert variant="warning">Ничего не найдено</Alert>}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div className="text-xs opacity-70">Показано {pageItems.length} из {filtered.length}</div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => goPage(currentPage - 1)}
              disabled={arrowLoading || currentPage <= 1}
              className="cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm">{currentPage} / {totalPages}</span>
            <Button
              onClick={() => goPage(currentPage + 1)}
              disabled={arrowLoading || currentPage >= totalPages}
              className="cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .animate-fade { animation: fadeSwap 260ms ease; }
        @keyframes fadeSwap {
          from { opacity: .001; transform: translateY(4px); }
          to   { opacity: 1;    transform: translateY(0);    }
        }
      `}</style>
    </LayoutShell>
  )
}
