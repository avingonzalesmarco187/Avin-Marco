import type { ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  index: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({ index, eyebrow, title, description, align = 'left', className }: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <div className={cn('max-w-2xl', centered && 'mx-auto text-center', className)}>
      <Reveal>
        <p
          className={cn(
            'flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.28em] text-cyan',
            centered && 'justify-center',
          )}
        >
          <span className="text-subtle">{index}</span>
          <span aria-hidden className="h-px w-10 bg-linear-to-r from-cyan/80 to-transparent" />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-5 text-balance font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl xl:text-5xl">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.12}>
          <p className="mt-5 text-pretty text-base leading-relaxed text-muted sm:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  )
}
