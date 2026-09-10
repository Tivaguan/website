import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { getLenis } from './lenis'

gsap.registerPlugin(ScrollToPlugin)

// Height of the fixed header, mirroring `scroll-padding-top` in index.css.
const HEADER_OFFSET = 80

// Same curve as GSAP's power2.inOut.
const easeInOutQuad = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)

/**
 * Anchor handler for the in-page nav.
 *
 * Native `scrollIntoView({ behavior: 'smooth' })` is unreliable here: the page
 * runs GSAP scrub timelines and a pinned Drinks section, and the browser drops
 * an in-flight smooth scroll as soon as that machinery shifts layout under the
 * scroller. Short hops down the page usually survive; the footer's "Back to
 * top" travels the whole document through the pin and dies mid-flight. Tweening
 * the scroll with GSAP keeps ownership of the animation on our side, so it
 * always lands.
 */
export function scrollToSection(event) {
  const href = event.currentTarget.getAttribute('href')
  if (!href || !href.startsWith('#')) return

  const target = document.querySelector(href)
  if (!target) return

  event.preventDefault()

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  const y = Math.min(
    Math.max(0, window.scrollY + target.getBoundingClientRect().top - HEADER_OFFSET),
    Math.max(0, maxScroll),
  )

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const distance = Math.abs(y - window.scrollY)
  // Long trips take a touch longer, but never drag on.
  const duration = reduceMotion ? 0 : Math.min(1.1, Math.max(0.45, distance / 6000))

  const lenis = getLenis()
  if (lenis) {
    // Lenis owns the scroll position while it runs; a separate GSAP tween
    // would fight its smoothing.
    lenis.scrollTo(y, { duration, easing: easeInOutQuad })
  } else {
    gsap.to(window, {
      scrollTo: { y, autoKill: false },
      duration,
      ease: 'power2.inOut',
      overwrite: true,
    })
  }

  window.history.replaceState(null, '', href)
}
