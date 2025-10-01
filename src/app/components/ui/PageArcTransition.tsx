'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'

interface PageArcTransitionProps {
  active: boolean
  onComplete?: () => void
  /** длительность в мс */
  durationMs?: number
  /** текст на дуге */
  title?: string
  /** grow — дуга растёт снизу; slideUpArc — уезжает вверх по дуге; slideUp — плоский уезд (опционально) */
  variant?: 'grow' | 'slideUpArc' | 'slideUp'
  /** показывать текст */
  showTitle?: boolean
}

export default function PageArcTransition({
  active,
  onComplete,
  durationMs = 2200,
  title = 'Добро пожаловать',
  variant = 'grow',
  showTitle = true,
}: PageArcTransitionProps) {
  useEffect(() => {
    if (!active) return
    const t = setTimeout(() => onComplete?.(), durationMs + 120)
    return () => clearTimeout(t)
  }, [active, durationMs, onComplete])

  // Плавности
  const ease = [0.77, 0, 0.175, 1] as const
  const easeOutSoft = [0.16, 1, 0.3, 1] as const
  const seconds = durationMs / 1000

  // clip-path для дуги
  const clipGrowInitial = 'circle(0% at 50% 100%)'
  const clipGrowAnimate = 'circle(160% at 50% 100%)'
  const clipSlideArcInit = 'circle(160% at 50% 100%)'
  const clipSlideArcLeave = 'circle(0% at 50% -20%)'

  // Анимация заголовка (внутри клип-слоя)
  const titleInitial =
    variant === 'grow' ? { opacity: 0, y: 40 } : { opacity: 1, y: 0 }
  const titleAnimate =
    variant === 'grow' ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }
  const titleTransition =
    variant === 'grow'
      ? ({ delay: Math.min(0.6, seconds * 0.45), duration: 0.9, ease: easeOutSoft } as const)
      : ({ duration: seconds * 0.95, ease } as const)

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="arc-root"
          className="fixed inset-0 z-[100000] pointer-events-none flex items-center justify-center"
          style={{ background: 'transparent' }}
        >
          {/* Варианты с дугой (clip-path) */}
          {(variant === 'grow' || variant === 'slideUpArc') && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={
                variant === 'grow'
                  ? { clipPath: clipGrowInitial }
                  : { clipPath: clipSlideArcInit }
              }
              animate={
                variant === 'grow'
                  ? { clipPath: clipGrowAnimate }
                  : { clipPath: clipSlideArcLeave }
              }
              exit={
                variant === 'grow'
                  ? { clipPath: clipGrowInitial }
                  : { clipPath: clipSlideArcLeave }
              }
              transition={{ duration: seconds, ease }}
            >
              {/* Синяя дуга — фон клипнутого контейнера */}
              <div className="absolute inset-0" style={{ backgroundColor: 'var(--brand)' }} />
              {showTitle && (
                <motion.h1
                  initial={titleInitial}
                  animate={titleAnimate}
                  transition={titleTransition}
                  className="relative z-[1] text-3xl md:text-4xl font-semibold text-[var(--brand-foreground)] select-none"
                >
                  {title}
                </motion.h1>
              )}
            </motion.div>
          )}

          {/* Плоский сдвиг (на случай, если нужен) */}
          {variant === 'slideUp' && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ y: 0 }}
              animate={{ y: '-100%' }}
              exit={{ y: '-100%' }}
              transition={{ duration: seconds, ease }}
              style={{ backgroundColor: 'var(--brand)' }}
            >
              {showTitle && (
                <motion.h1
                  initial={{ opacity: 1, y: 0 }}
                  animate={{ opacity: 0, y: -20 }}
                  transition={{ duration: seconds * 0.95, ease }}
                  className="relative z-[1] text-3xl md:text-4xl font-semibold text-[var(--brand-foreground)] select-none"
                >
                  {title}
                </motion.h1>
              )}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
