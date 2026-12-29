'use client'

import { useEffect, useRef, useState } from 'react'

const COUNT_DURATION = 3000
const EXIT_DURATION = 1000

const PASS_PATH = 'M525 340 L700 210 L845 400 L1036 348'
const PLAYERS = [
  { x: 525, y: 340 },
  { x: 700, y: 210 },
  { x: 845, y: 400 },
]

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
      const value = Math.round(linear * 90)
      if (counterRef.current) counterRef.current.textContent = String(value).padStart(2, '0')
      if (barRef.current) barRef.current.style.transform = `scaleX(${linear})`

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
      className="intro-loader intro-grass fixed inset-0 z-[100] flex flex-col gap-4 p-6 text-primary-foreground md:p-10"
      data-phase={phase}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="intro-content flex items-center justify-between gap-4 text-xs font-medium uppercase tracking-[0.3em]">
        <span>Reda Boujlil</span>
        <span className="flex items-center gap-3 border border-primary-foreground/40 px-3 py-2 tabular-nums">
          <span>RB</span>
          <span className="intro-score relative inline-flex h-4 flex-col w-3 overflow-hidden font-display text-base leading-4 tracking-normal">
            <span className="intro-score-before">0</span>
            <span className="intro-score-after">1</span>
          </span>
          <span className="text-primary-foreground/60">{'—'}</span>
          <span className="font-display text-base leading-4 tracking-normal">0</span>
          <span>OPP</span>
        </span>
      </div>

      <div className="intro-content relative flex min-h-0 flex-1 items-center justify-center">
        <svg
          viewBox="0 0 1050 680"
          className="h-full max-h-full w-full max-w-4xl"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
        >
          <g className="intro-pitch">
            <rect className="intro-draw" x="20" y="20" width="1010" height="640" pathLength={1} />
            <line className="intro-draw" x1="525" y1="20" x2="525" y2="660" pathLength={1} />
            <circle className="intro-draw intro-draw-late" cx="525" cy="340" r="91.5" pathLength={1} />

            <rect className="intro-draw intro-draw-late" x="20" y="138.5" width="165" height="403" pathLength={1} />
            <rect className="intro-draw intro-draw-late" x="20" y="248.5" width="55" height="183" pathLength={1} />
            <path className="intro-draw intro-draw-later" d="M185 266.9 A91.5 91.5 0 0 1 185 413.1" pathLength={1} />

            <rect className="intro-draw intro-draw-late" x="865" y="138.5" width="165" height="403" pathLength={1} />
            <rect className="intro-draw intro-draw-late" x="975" y="248.5" width="55" height="183" pathLength={1} />
            <path className="intro-draw intro-draw-later" d="M865 266.9 A91.5 91.5 0 0 0 865 413.1" pathLength={1} />

            <path className="intro-draw intro-draw-later" d="M20 30 A10 10 0 0 0 30 20 M1020 20 A10 10 0 0 0 1030 30 M1030 650 A10 10 0 0 0 1020 660 M30 660 A10 10 0 0 0 20 650" pathLength={1} />

            <rect className="intro-draw intro-draw-later" x="4" y="303.4" width="16" height="73.2" pathLength={1} />
            <g className="intro-net">
              <rect className="intro-draw intro-draw-later" x="1030" y="303.4" width="16" height="73.2" pathLength={1} />
            </g>

            <g fill="currentColor" stroke="none">
              <circle cx="525" cy="340" r="4" />
              <circle cx="130" cy="340" r="4" />
              <circle cx="920" cy="340" r="4" />
            </g>
          </g>

          <path className="intro-pass" d={PASS_PATH} strokeWidth="3" strokeDasharray="1" pathLength={1} />

          {PLAYERS.map((p, i) => (
            <g key={`${p.x}-${p.y}`} className="intro-player" style={{ animationDelay: `${0.9 + i * 0.12}s` }}>
              <circle cx={p.x} cy={p.y} r="16" strokeWidth="2.5" />
              <circle cx={p.x} cy={p.y} r="6" fill="currentColor" stroke="none" />
            </g>
          ))}

          <g className="intro-ball">
            <circle r="11" fill="currentColor" stroke="none" />
            <circle className="intro-ball-panels" r="6" stroke="var(--primary)" strokeWidth="3" strokeDasharray="4 3" />
          </g>
        </svg>

        <span className="intro-goal pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[22vw] uppercase leading-none md:text-[11rem]">
          Goal
        </span>
      </div>

      <div className="intro-content flex flex-col gap-4">
        <div className="flex items-end justify-between gap-6">
          <span className="font-display text-[22vw] leading-none tabular-nums md:text-[7.5rem]">
            <span ref={counterRef}>00</span>
            <span className="align-top text-[0.4em]">{"'"}</span>
          </span>
          <span className="max-w-40 pb-3 text-right text-xs uppercase leading-relaxed tracking-[0.3em] md:pb-5">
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
