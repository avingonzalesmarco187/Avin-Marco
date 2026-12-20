import type { CSSProperties } from 'react'
import { CodeXml } from 'lucide-react'
import { TECH, type TechId } from '../data/tech'

type OrbitProps = {
  items: TechId[]
  size: string
  duration: number
  reverse?: boolean
  startAngle?: number
}

/** A dashed ring whose tech icons circle the centre while staying upright. */
function Orbit({ items, size, duration, reverse = false, startAngle = 0 }: OrbitProps) {
  const spin = { '--orbit-duration': `${duration}s`, animationDirection: reverse ? 'reverse' : 'normal' } as CSSProperties
  const counterSpin = { '--orbit-duration': `${duration}s`, animationDirection: reverse ? 'normal' : 'reverse' } as CSSProperties

  return (
    <div
      className="absolute left-1/2 top-1/2 -translate-1/2 rounded-full border border-dashed border-white/10"
      style={{ width: size, height: size }}
    >
      <div className="orbit-spin absolute inset-0" style={spin}>
        {items.map((id, i) => {
          const angle = ((startAngle + (360 / items.length) * i) * Math.PI) / 180
          const { icon: Icon, color, name } = TECH[id]
          return (
            <div
              key={id}
              className="absolute -translate-1/2"
              style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
            >
              <div className="orbit-spin" style={counterSpin}>
                <div title={name} className="clay-sm grid size-12 place-items-center rounded-2xl sm:size-14 xl:size-16">
                  <Icon className="size-6 sm:size-7 xl:size-8" style={{ color }} />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** Hero illustration: the core tech stack orbiting a clay code badge, plus a small code card. */
export function HeroVisual() {
  return (
    <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[28rem] lg:max-w-[34rem]">
      <div className="absolute inset-[22%] rounded-full bg-violet/20 blur-[90px]" />

      <Orbit items={['react', 'typescript', 'tailwind', 'laravel']} size="88%" duration={60} startAngle={-30} />
      <Orbit items={['supabase', 'javascript', 'claude', 'css']} size="56%" duration={42} reverse startAngle={20} />

      {/* Centre badge */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="clay grid aspect-square w-[26%] place-items-center rounded-[30%]">
          <span className="clay-violet grid aspect-square w-[62%] place-items-center rounded-[30%]">
            <CodeXml className="size-1/2 text-on-accent" strokeWidth={2.25} />
          </span>
        </div>
      </div>

      {/* Code card */}
      <div className="clay-sm absolute -left-[4%] bottom-[2%] hidden animate-float-slow rounded-2xl px-4 py-3.5 font-mono text-[11px] leading-[1.75] text-muted [animation-delay:-2s] sm:block xl:text-xs">
        <div className="mb-2 flex gap-1.5">
          <span className="size-2 rounded-full bg-coral/80" />
          <span className="size-2 rounded-full bg-amber/80" />
          <span className="size-2 rounded-full bg-mint/80" />
        </div>
        <p>
          <span className="text-violet-soft">const</span> <span className="text-cyan">developer</span> = {'{'}
        </p>
        <p className="pl-4">
          role: <span className="text-amber">'Full Stack Dev'</span>,
        </p>
        <p className="pl-4">
          stack: [<span className="text-amber">'React'</span>, <span className="text-amber">'Laravel'</span>],
        </p>
        <p className="pl-4">
          openToWork: <span className="text-mint">true</span>,
        </p>
        <p>{'}'}</p>
      </div>
    </div>
  )
}
