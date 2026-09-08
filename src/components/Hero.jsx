import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

// The wordmark, splash and cup are meant to land together. The cup model is
// small enough now that it normally wins the race, but never leave the hero
// blank if a slow network stalls it.
const REVEAL_FALLBACK_MS = 3000

export function Hero({ ready }) {
  const root = useRef()
  const [timedOut, setTimedOut] = useState(false)
  const reveal = ready || timedOut

  useEffect(() => {
    if (ready) return
    const timer = window.setTimeout(() => {
      performance.mark?.('hero-reveal-fallback')
      setTimedOut(true)
    }, REVEAL_FALLBACK_MS)
    return () => window.clearTimeout(timer)
  }, [ready])

  useLayoutEffect(() => {
    if (!reveal) return
    performance.mark?.('hero-reveal')

    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set('[data-hero-wordmark], [data-hero-splash]', {
          opacity: 1,
        })
        return
      }

      const intro = gsap.timeline()

      intro
        .fromTo(
          '[data-hero-wordmark]',
          { opacity: 0, scale: 0.965 },
          { opacity: 1, scale: 1, duration: 0.58, ease: 'power2.out' },
        )
        .fromTo(
          '[data-hero-splash]',
          {
            y: '15vh',
            scaleX: 0.72,
            scaleY: 0.42,
            opacity: 0,
            transformOrigin: '50% 88%',
          },
          {
            y: 0,
            scaleX: 1,
            scaleY: 1,
            opacity: 0.92,
            duration: 1.12,
            ease: 'power4.out',
          },
          0.12,
        )
    }, root)
    return () => ctx.revert()
  }, [reveal])

  return (
    <section
      id="home"
      ref={root}
      className="site-gutter relative flex h-svh flex-col pt-24 pb-8 md:pt-28"
    >
      {/* Stage: wordmark sits behind, the cup floats over it. */}
      <div className="relative flex-1">
        <div className="pointer-events-none absolute inset-x-[-4vw] top-[35%] z-0 -translate-y-1/2 text-center select-none">
          <h1
            data-hero-wordmark
            className="leading-none font-display font-bold tracking-tight text-ink opacity-0"
            style={{ fontSize: 'clamp(5rem, 25vw, 23rem)' }}
          >
            MATCHAI
          </h1>
        </div>

        <div className="pointer-events-none absolute top-[72%] left-1/2 z-[5] w-[min(92vw,64rem)] -translate-x-1/2 -translate-y-1/2 md:top-[78%] md:w-[min(70vw,64rem)]">
          <img
            data-hero-splash
            src="/images/matcha-splash.webp"
            width="1536"
            height="1024"
            fetchPriority="high"
            decoding="async"
            alt=""
            aria-hidden
            className="block h-auto w-full object-contain opacity-0 will-change-transform select-none"
          />
        </div>
      </div>

    </section>
  )
}
