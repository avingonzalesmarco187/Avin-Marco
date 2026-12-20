import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../lib/cn'

type MarqueeProps = { children: ReactNode; duration?: number; gap?: string; className?: string }

/** Seamless infinite horizontal scroller; pauses on hover. */
export function Marquee({ children, duration = 40, gap = '1rem', className }: MarqueeProps) {
  const style = { '--marquee-duration': `${duration}s`, '--marquee-gap': gap } as CSSProperties
  return (
    <div className={cn('marquee', className)} style={style}>
      <div className="marquee-track">{children}</div>
      <div aria-hidden className="marquee-track">
        {children}
      </div>
    </div>
  )
}
