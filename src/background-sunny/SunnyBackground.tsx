import { useLayoutEffect, useRef } from 'react'
import { animate, createScope } from 'animejs'
import { parallax } from '../lib/parallax'
import './sunny.css'

/**
 * Clouds: vertical position (% of screen), width (px), seconds to cross the screen,
 * opacity, where along its path each cloud starts (0–1), and depth: how far (in % of
 * screen height) it rises over the whole page scroll. Bigger, closer clouds rise faster;
 * the ones below the screen float up into view as you scroll down.
 */
const CLOUDS = [
  { top: 8, width: 300, duration: 140, opacity: 0.95, start: 0.15, depth: 30 },
  { top: 22, width: 200, duration: 170, opacity: 0.8, start: 0.55, depth: 18 },
  { top: 40, width: 360, duration: 190, opacity: 0.7, start: 0.8, depth: 40 },
  { top: 58, width: 240, duration: 160, opacity: 0.65, start: 0.35, depth: 22 },
  { top: 74, width: 420, duration: 220, opacity: 0.75, start: 0.05, depth: 55 },
  { top: 86, width: 260, duration: 180, opacity: 0.6, start: 0.65, depth: 28 },
  { top: 105, width: 320, duration: 200, opacity: 0.7, start: 0.45, depth: 45 },
  { top: 125, width: 220, duration: 170, opacity: 0.65, start: 0.9, depth: 38 },
  { top: 140, width: 380, duration: 210, opacity: 0.75, start: 0.25, depth: 60 },
] as const

/** How far the sun rises over the whole page scroll (% of screen height). */
const SUN_DEPTH = 14

/** A soft, puffy clay cloud. */
function Cloud() {
  return (
    <svg viewBox="0 0 220 110" className="sunny-cloud-shape">
      <defs>
        <linearGradient id="cloud-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.65" stopColor="#f4f7fd" />
          <stop offset="1" stopColor="#dde5f5" />
        </linearGradient>
      </defs>
      <path
        fill="url(#cloud-fill)"
        d="M48 98 C22 98 12 80 20 66 C26 54 40 50 50 53 C50 32 70 18 92 22 C104 6 136 4 150 26 C172 20 194 36 190 58 C206 62 212 80 202 90 C196 96 188 98 180 98 Z"
      />
    </svg>
  )
}

/**
 * Fixed page background for light mode: a soft blue sky, a glowing sun with slowly
 * turning rays, and clay clouds drifting across. Motion is driven by anime.js and
 * stops for visitors who prefer reduced motion.
 */
export function SunnyBackground() {
  const rootRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const scope = createScope({
      root: rootRef,
      mediaQueries: { reduce: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches.reduce) return
      const root = rootRef.current!

      // 1 — Sun: rays turn slowly, the glow gently breathes.
      animate(root.querySelector('.sunny-rays')!, { rotate: 360, duration: 90000, ease: 'linear', loop: true })
      animate(root.querySelector('.sunny-glow')!, {
        scale: [1, 1.12],
        opacity: [0.85, 1],
        duration: 6000,
        ease: 'inOutSine',
        alternate: true,
        loop: true,
      })

      // 2 — Scroll parallax: the sun rises slowly as you scroll down, and sinks back as you scroll up.
      parallax(root.querySelector('.sunny-sun')!, SUN_DEPTH)

      // 3 — Clouds: drift left → right across the screen, then come round again.
      root.querySelectorAll<HTMLElement>('.sunny-cloud').forEach((cloud, i) => {
        const c = CLOUDS[i]
        const duration = c.duration * 1000
        cloud.style.left = '0px' // the animation positions it from here
        const drift = animate(cloud, {
          x: [`-${c.width + 40}px`, '100vw'],
          duration,
          ease: 'linear',
          loop: true,
        })
        drift.seek(duration * c.start) // spread the clouds out from the first frame

        // Each cloud rises with the scroll at its own speed (its depth).
        parallax(cloud.firstElementChild!, c.depth)

        // A slight bob up and down so they feel light.
        animate(cloud.firstElementChild!.firstElementChild!, {
          y: [-6, 6],
          duration: 5000 + i * 900,
          ease: 'inOutSine',
          alternate: true,
          loop: true,
        })
      })
    })
    return () => scope.revert()
  }, [])

  return (
    <div ref={rootRef} aria-hidden className="sunny-bg">
      <div className="sunny-sun">
        <div className="sunny-rays" />
        <div className="sunny-glow" />
        <div className="sunny-core" />
      </div>
      {CLOUDS.map((c, i) => (
        <div
          key={i}
          className="sunny-cloud"
          style={{ top: `${c.top}%`, width: c.width, opacity: c.opacity, left: `${c.start * 100}%` }}
        >
          <div className="sunny-cloud-depth">
            <div>
              <Cloud />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
