import type { HTMLAttributes, PointerEvent } from 'react'
import { cn } from '../lib/cn'

type ClayCardProps = HTMLAttributes<HTMLDivElement> & { spotlight?: boolean }

/** Puffy clay surface with an optional soft spotlight that follows the cursor. */
export function ClayCard({ spotlight = true, className, onPointerMove, ...rest }: ClayCardProps) {
  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (spotlight) {
      const rect = e.currentTarget.getBoundingClientRect()
      e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
      e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
    }
    onPointerMove?.(e)
  }

  return (
    <div
      data-spotlight={spotlight ? '' : undefined}
      onPointerMove={handlePointerMove}
      className={cn('clay rounded-[1.75rem]', className)}
      {...rest}
    />
  )
}
