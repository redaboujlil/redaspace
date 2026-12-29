'use client'

import { useEffect, useRef, useState } from 'react'

const COUNT_DURATION = 1700
const EXIT_DURATION = 1000

export function IntroLoader() {
  const [phase, setPhase] = useState<'counting' | 'exit' | 'done'>('counting')
  const counterRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  const shouldPlayRef = useRef<boolean | null>(null)

  useEffect(() => {
    const root = document.documentElement
    shouldPlayRef.current ??= root.classList.contains('intro')
    if (!shouldPlayRef.current) {
      setPhase('done')
      return
    }

    let frame = 0
    let exitTimer: number | undefined
    const start = performance.now()

    const tick = (now: number) => {
      const linear = Math.min((now - start) / COUNT_DURATION, 1)
      const eased = 1 - Math.pow(1 - linear, 3)
      const value = Math.round(eased * 90)
      if (counterRef.current) counterRef.current.textContent = String(value).padStart(2, '0')
      if (barRef.current) barRef.current.style.transform = `scaleX(${eased})`

      if (linear < 1) {
        frame = requestAnimationFrame(tick)
        return
      }

      setPhase('exit')
      root.classList.remove('intro')
      try {
        sessionStorage.setItem('intro-seen', '1')
      } catch {}
      exitTimer = window.setTimeout(() => setPhase('done'), EXIT_DURATION)
    }

    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(exitTimer)
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      className="intro-loader fixed inset-0 z-[100] flex flex-col justify-between bg-primary p-6 text-primary-foreground md:p-10"
      data-phase={phase}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="intro-content flex items-start justify-between text-xs font-medium uppercase tracking-[0.3em]">
        <span>Reda Boujlil</span>
        <span className="text-right">Kick-off</span>
      </div>

      <div className="intro-content flex flex-1 items-center justify-center">
        <div className="relative flex aspect-square w-48 items-center justify-center md:w-64">
          <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
            <line className="intro-draw" x1="-400" y1="100" x2="600" y2="100" stroke="currentColor" strokeWidth="1" pathLength={1} />
            <circle className="intro-draw intro-draw-late" cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="1.5" pathLength={1} />
            <circle className="intro-dot" cx="100" cy="100" r="3" fill="currentColor" />
          </svg>
          <span className="intro-mono relative flex items-center gap-2 bg-primary px-3 font-display text-5xl uppercase md:text-6xl">
            <span>R</span>
            <span className="h-12 w-px rotate-[25deg] bg-primary-foreground md:h-14" aria-hidden="true" />
            <span className="translate-y-3">B</span>
          </span>
        </div>
      </div>

      <div className="intro-content flex flex-col gap-4">
        <div className="flex items-end justify-between gap-6">
          <span className="font-display text-[28vw] leading-none tabular-nums md:text-[11rem]">
            <span ref={counterRef}>00</span>
            <span className="text-[0.4em] align-top">{"'"}</span>
          </span>
          <span className="max-w-40 pb-3 text-right text-xs uppercase leading-relaxed tracking-[0.3em] md:pb-6">
            Video &amp; Performance Analyst
          </span>
        </div>
        <span className="h-px w-full bg-primary-foreground/30" aria-hidden="true">
          <span ref={barRef} className="block h-px w-full origin-left scale-x-0 bg-primary-foreground" />
        </span>
      </div>
    </div>
  )
}
