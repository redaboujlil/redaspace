'use client'

import { useEffect } from 'react'

export function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'))
      return
    }

    // Elements re-hide only when they leave below the viewport, so they replay on every scroll down.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          } else if (entry.boundingClientRect.top > 0) {
            entry.target.classList.remove('is-visible')
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
    )
    elements.forEach((el) => observer.observe(el))

    const parallax = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    const marquees = Array.from(document.querySelectorAll<HTMLElement>('[data-marquee]'))
    let frame = 0

    const update = () => {
      frame = 0
      const scrollY = window.scrollY
      const viewport = window.innerHeight
      const max = root.scrollHeight - viewport
      root.style.setProperty('--scroll-progress', String(max > 0 ? scrollY / max : 0))

      for (const el of parallax) {
        const speed = Number(el.dataset.parallax) || 0
        el.style.translate = `0 ${(scrollY * speed).toFixed(1)}px`
      }

      for (const el of marquees) {
        const rect = el.getBoundingClientRect()
        if (rect.bottom < 0 || rect.top > viewport) continue
        const direction = el.dataset.marquee === 'reverse' ? 1 : -1
        const offset = (rect.top - viewport) * 0.35 * direction
        el.style.translate = `${offset.toFixed(1)}px 0`
      }
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return <div className="scroll-progress" aria-hidden="true" />
}
