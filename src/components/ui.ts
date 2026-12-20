import type { Tone } from '../data/portfolio'
import { cn } from '../lib/cn'

type ButtonOptions = {
  variant?: 'primary' | 'secondary'
  size?: 'md' | 'lg'
  className?: string
}

/** Clay button styles, usable on <a> and <button> alike. */
export function buttonClasses({ variant = 'primary', size = 'md', className }: ButtonOptions = {}) {
  return cn(
    'group inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[translate,box-shadow,color] duration-200 active:translate-y-px',
    size === 'md' ? 'h-11 px-5 text-sm' : 'h-12 px-6 text-sm sm:h-14 sm:px-7 sm:text-base',
    variant === 'primary' ? 'clay-btn-primary text-on-accent' : 'clay-btn text-ink',
    className,
  )
}

/** Colored clay blobs — dark glyphs on the lighter tones keep icons legible. */
export const toneClass: Record<Tone, string> = {
  violet: 'clay-violet text-on-accent',
  cyan: 'clay-cyan text-on-light',
  pink: 'clay-pink text-on-light',
  amber: 'clay-amber text-on-light',
  mint: 'clay-mint text-on-light',
}
