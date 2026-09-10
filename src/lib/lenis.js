import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useEffect } from 'react'

let lenis = null

/** The running Lenis instance, or null (reduced motion, or not mounted yet). */
export const getLenis = () => lenis

/**
 * Smooth wheel scrolling.
 *
 * Lenis still scrolls the real document, so the ScrollTrigger pins and scrubs
 * keep working — it only needs to be driven by GSAP's ticker and to tell
 * ScrollTrigger when the position changes. Touch keeps native scrolling, and
 * reduced-motion visitors get no smoothing at all.
 */
export function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.registerPlugin(ScrollTrigger)
    const instance = new Lenis()
    lenis = instance
    instance.on('scroll', ScrollTrigger.update)

    const tick = (time) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      instance.destroy()
      if (lenis === instance) lenis = null
    }
  }, [])
}
