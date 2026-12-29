'use client'

import { useEffect, useRef, useState } from 'react'

const HOLD_DURATION = 1300
const EXIT_DURATION = 700

export function IntroLoader() {
  const [phase, setPhase] = useState<'playing' | 'exit' | 'done'>('playing')
  const shouldPlayRef = useRef<boolean | null>(null)

  useEffect(() => {
    const root = document.documentElement
    shouldPlayRef.current ??= root.classList.contains('intro')
    if (!shouldPlayRef.current) {
      setPhase('done')
      return
    }

    let doneTimer: number | undefined
    const exitTimer = window.setTimeout(() => {
      setPhase('exit')
      root.classList.remove('intro')
      try {
        sessionStorage.setItem('intro-seen', '1')
      } catch {}
      doneTimer = window.setTimeout(() => setPhase('done'), EXIT_DURATION)
    }, HOLD_DURATION)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      className="intro-loader fixed inset-0 z-[100] flex-col items-center justify-center gap-6 bg-primary text-primary-foreground"
      data-phase={phase}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="intro-content relative flex size-40 items-center justify-center md:size-48">
        <svg viewBox="0 0 200 200" className="absolute inset-0 size-full" fill="none" aria-hidden="true">
          <line className="intro-halfway" x1="-400" y1="100" x2="600" y2="100" stroke="currentColor" strokeWidth="1.5" />
          <circle
            className="intro-circle"
            cx="100"
            cy="100"
            r="92"
            stroke="currentColor"
            strokeWidth="2"
            pathLength={1}
            transform="rotate(-90 100 100)"
          />
        </svg>
        <span className="intro-ball relative block size-7 rounded-full bg-primary-foreground md:size-8">
          <span className="intro-ball-panel absolute inset-1.5 rounded-full border-2 border-dashed border-primary" />
        </span>
      </div>

      <span className="intro-content intro-name overflow-hidden font-display text-3xl uppercase tracking-wide md:text-4xl">
        <span className="block">Reda Boujlil</span>
      </span>
    </div>
  )
}
