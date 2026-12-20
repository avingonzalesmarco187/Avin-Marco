import Lenis from 'lenis'

let lenis: Lenis | null = null

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Starts Lenis smooth scrolling (skipped for reduced-motion users). Returns a cleanup function. */
export function initSmoothScroll(): () => void {
  if (prefersReducedMotion()) return () => {}
  lenis = new Lenis({ autoRaf: true, lerp: 0.09, smoothWheel: true })
  return () => {
    lenis?.destroy()
    lenis = null
  }
}

/** Smoothly scrolls to a section by id (or to the very top for "home"). */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const target = id === 'home' ? 0 : el
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.4 })
    return
  }
  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth'
  if (target === 0) window.scrollTo({ top: 0, behavior })
  else el.scrollIntoView({ behavior, block: 'start' })
}

/** Pauses smooth scrolling (e.g. while a modal is open). */
export function lockScroll() {
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
}

/** Resumes scrolling after lockScroll(). */
export function unlockScroll() {
  document.documentElement.style.overflow = ''
  lenis?.start()
}
