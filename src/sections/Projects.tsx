import { useEffect, useLayoutEffect, useRef, useState, type FocusEvent, type PointerEvent } from 'react'
import { animate, createScope, createTimer, onScroll, utils } from 'animejs'
import { ArrowRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { profile, projects } from '../data/portfolio'
import { ProjectDialog, STATUS_STYLES } from '../components/ProjectDialog'
import { ProjectPreview } from '../components/ProjectPreview'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { buttonClasses } from '../components/ui'
import { cn } from '../lib/cn'

/** Seconds for the carousel to move one full set of projects on its own. Lower = faster. */
const CAROUSEL_SECONDS = 45
/** How quickly a fling slows down and the carousel returns to its normal speed (higher = sooner). */
const SPIN_FRICTION = 0.0025
/** Pixels the pointer must move before a press counts as a drag rather than a click. */
const DRAG_THRESHOLD = 6
/** How much page scrolling turns the carousel (0.5 = 100px of scroll moves it 50px). */
const SCROLL_SPIN = 0.5
/** 3D drum: how far (degrees) the cards at the edges turn away, and how much smaller they get. */
const DRUM_TILT = 32
const DRUM_SHRINK = 0.14

type Project = (typeof projects)[number]

function ProjectCard({
  project,
  onOpen,
  hidden,
}: {
  project: Project
  onOpen: (card: HTMLElement) => void
  hidden?: boolean
}) {
  return (
    <article
      data-project-card
      data-spotlight
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
        e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
      }}
      className="clay group/card relative flex h-full w-[min(82vw,30rem)] shrink-0 flex-col rounded-[2rem] p-4 transition-[translate] duration-300 has-[button:hover]:-translate-y-1 sm:p-5"
    >
      <div className="clay-inset aspect-[16/10] w-full overflow-hidden rounded-[1.4rem] p-2 sm:p-2.5">
        <div className="size-full transition-transform duration-700 ease-out group-hover/card:scale-[1.03]">
          <ProjectPreview kind={project.preview} />
        </div>
      </div>

      <div className="flex w-full flex-1 flex-col px-2 pb-2 pt-6 sm:px-3">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">{project.category}</p>
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1',
              STATUS_STYLES[project.status],
            )}
          >
            <span className="size-1.5 rounded-full bg-current" />
            {project.status}
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl font-semibold text-ink sm:text-2xl">
          {/* The button stretches over the whole card, so clicking anywhere opens the details. */}
          <button
            type="button"
            aria-haspopup="dialog"
            tabIndex={hidden ? -1 : undefined}
            onClick={(e) => onOpen(e.currentTarget.closest('article')!)}
            className="text-left outline-none after:absolute after:inset-0 after:z-10 after:cursor-pointer after:rounded-[2rem] focus-visible:after:ring-2 focus-visible:after:ring-cyan/70"
          >
            {project.title}
          </button>
        </h3>
        <p className="mt-3 line-clamp-2 text-pretty text-sm leading-relaxed text-muted sm:text-[0.95rem]">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-white/[0.04] px-3 py-1 text-xs font-medium text-muted ring-1 ring-white/10"
            >
              {tag}
            </li>
          ))}
        </ul>

        <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-violet-soft transition-colors group-hover/card:text-ink">
          View details
          <ArrowRight className="size-4 transition-transform duration-300 group-hover/card:translate-x-1" />
        </span>
      </div>
    </article>
  )
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  // Carousel state, kept in refs because it changes every frame.
  const spin = useRef({
    pos: 0, // current offset in px (≤ 0)
    velocity: 0, // px per ms (negative = moving left)
    autoSpeed: 0, // px per ms when left alone (always positive)
    direction: -1 as 1 | -1, // -1 = right → left (scrolling down), 1 = left → right (scrolling up)
    setWidth: 1, // width of one set of projects
    paused: false, // keyboard focus / dialog open
    drag: null as null | { startX: number; startPos: number; lastX: number; lastT: number; moved: boolean; id: number },
    suppressClick: false,
  })
  const [active, setActive] = useState<number | null>(null)
  const [origin, setOrigin] = useState<DOMRect | null>(null)

  useLayoutEffect(() => {
    const scope = createScope({
      root: sectionRef,
      mediaQueries: { reduce: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches.reduce) return
      const section = sectionRef.current!

      // 1 — Slide in by scroll direction: scrolling down (from Skills) it comes in from the right,
      //     scrolling up (from Experience) it comes in from the left.
      const slideIn = (el: HTMLElement, distance: number, delay: number) => {
        const hide = (side: 1 | -1) => utils.set(el, { x: `${side * distance}vw`, opacity: 0 })
        const show = (side: 1 | -1) =>
          animate(el, { x: [`${side * distance}vw`, '0vw'], opacity: [0, 1], duration: 1100, delay, ease: 'outExpo' })

        // Start hidden on the right, unless it is already on screen when the page loads.
        const r = el.getBoundingClientRect()
        if (r.top > window.innerHeight || r.bottom < 0) hide(1)

        onScroll({
          target: el,
          enter: 'bottom top', // its top reaches the bottom of the screen
          leave: 'top bottom', // its bottom passes the top of the screen
          onEnterForward: () => show(1), // scrolling down → from the right
          onEnterBackward: () => show(-1), // scrolling up → from the left
          onLeaveForward: () => hide(-1), // gone off the top → wait on the left
          onLeaveBackward: () => hide(1), // gone off the bottom → wait on the right
        })
      }
      slideIn(section.querySelector<HTMLElement>('[data-slide-heading]')!, 35, 0)
      slideIn(section.querySelector<HTMLElement>('[data-slide-carousel]')!, 60, 120)
    })
    return () => scope.revert()
  }, [])

  // 2 — Carousel: moves left at a steady speed forever, and can be dragged / flung both ways.
  //     The row holds the projects twice, so wrapping the offset by one set's width loops seamlessly.
  useEffect(() => {
    const track = trackRef.current!
    const s = spin.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Each card's centre within the row, cached so the per-frame work needs no layout reads.
    let items: { el: HTMLElement; center: number }[] = []
    let halfView = window.innerWidth / 2

    const measure = () => {
      s.setWidth = Math.max(1, track.scrollWidth / 2)
      halfView = (viewportRef.current?.clientWidth ?? window.innerWidth) / 2
      items = Array.from(track.querySelectorAll<HTMLElement>('li[data-index]')).map((el) => ({
        el,
        center: el.offsetLeft + el.offsetWidth / 2, // relative to the track (its offsetParent)
      }))
      s.autoSpeed = reduce ? 0 : s.setWidth / (CAROUSEL_SECONDS * 1000)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    const autoVelocity = () => (s.paused ? 0 : s.direction * s.autoSpeed)
    s.velocity = autoVelocity()

    // Page scrolling turns the carousel instantly: down → right to left, up → left to right.
    let lastY = window.scrollY
    const onScrollPage = () => {
      const dy = window.scrollY - lastY
      lastY = window.scrollY
      if (!dy || s.drag) return
      const direction = dy > 0 ? -1 : 1
      if (direction !== s.direction) {
        s.direction = direction
        s.velocity = autoVelocity() // switch direction at once, no slow-down / speed-up
      }
      if (reduce) return
      const r = sectionRef.current!.getBoundingClientRect()
      if (r.bottom > 0 && r.top < window.innerHeight) s.pos -= dy * SCROLL_SPIN
    }
    window.addEventListener('scroll', onScrollPage, { passive: true })

    // anime.js timer = one tick per frame, in sync with every other anime.js animation.
    const timer = createTimer({
      onUpdate: (self) => {
        const dt = Math.min(self.deltaTime, 64)
        if (!s.drag) {
          // Ease the speed toward its target: the auto speed, or 0 while paused. After a fling
          // this is what makes the carousel coast and slow down naturally.
          const target = autoVelocity()
          s.velocity += (target - s.velocity) * Math.min(1, dt * SPIN_FRICTION)
          s.pos += s.velocity * dt
        }
        s.pos = utils.wrap(s.pos, -s.setWidth, 0)
        track.style.transform = `translate3d(${s.pos}px, 0, 0)`

        // Rotating drum: each card turns and shrinks the further it is from the centre.
        for (const { el, center } of items) {
          const n = utils.clamp((center + s.pos - halfView) / halfView, -1.3, 1.3)
          el.style.transform = `perspective(1400px) rotateY(${n * DRUM_TILT}deg) scale(${1 - Math.abs(n) * DRUM_SHRINK})`
          el.style.zIndex = String(100 - Math.round(Math.abs(n) * 50))
        }
      },
    })
    return () => {
      timer.revert()
      observer.disconnect()
      window.removeEventListener('scroll', onScrollPage)
    }
  }, [])

  // Stop while a project is open.
  useEffect(() => {
    spin.current.paused = active !== null
  }, [active])

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return
    const s = spin.current
    s.drag = { startX: e.clientX, startPos: s.pos, lastX: e.clientX, lastT: e.timeStamp, moved: false, id: e.pointerId }
  }

  const onPointerMove = (e: PointerEvent) => {
    const s = spin.current
    const d = s.drag
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.startX
    if (!d.moved && Math.abs(dx) > DRAG_THRESHOLD) {
      d.moved = true
      // Only capture once it is a real drag, so plain clicks still reach the cards.
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    if (!d.moved) return
    s.pos = d.startPos + dx
    const dt = Math.max(1, e.timeStamp - d.lastT)
    // Smoothed release speed, so a quick flick keeps spinning.
    s.velocity = s.velocity * 0.6 + ((e.clientX - d.lastX) / dt) * 0.4
    d.lastX = e.clientX
    d.lastT = e.timeStamp
  }

  const endDrag = (e: PointerEvent) => {
    const s = spin.current
    if (!s.drag || s.drag.id !== e.pointerId) return
    if (s.drag.moved) {
      s.suppressClick = true
      // A pause at the end of a drag means no fling.
      if (e.timeStamp - s.drag.lastT > 80) s.velocity = 0
    }
    s.drag = null
  }

  const setPaused = (paused: boolean) => {
    spin.current.paused = paused || active !== null
  }

  // Tabbing to a card that is off-screen: bring it into view instead of letting the browser scroll the row.
  const onFocusCard = (e: FocusEvent) => {
    setPaused(true)
    const viewport = viewportRef.current!
    viewport.scrollLeft = 0
    const card = (e.target as HTMLElement).closest('article')
    if (!card) return
    const v = viewport.getBoundingClientRect()
    const r = card.getBoundingClientRect()
    if (r.left < v.left || r.right > v.right) spin.current.pos -= r.left - v.left - (v.width - r.width) / 2
  }

  /** The on-screen copy of a project's card (the row contains each project twice). */
  const visibleCard = (index: number) => {
    const cards = Array.from(sectionRef.current?.querySelectorAll<HTMLElement>(`[data-index="${index}"]`) ?? [])
    return (
      cards.find((el) => {
        const r = el.getBoundingClientRect()
        return r.right > 0 && r.left < window.innerWidth
      }) ?? cards[0]
    )
  }

  const openProject = (index: number, card: HTMLElement) => {
    setOrigin(card.getBoundingClientRect())
    setActive(index)
  }

  const stepProject = (direction: 1 | -1) => {
    setActive((current) => {
      if (current === null) return current
      const next = (current + direction + projects.length) % projects.length
      setOrigin(visibleCard(next)?.getBoundingClientRect() ?? null)
      return next
    })
  }

  return (
    <section id="projects" ref={sectionRef} className="relative overflow-x-clip py-20 lg:py-24">
      <div className="shell">
        <div data-slide-heading className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Projects"
            title="Featured Projects"
            description="A selection of personal and concept projects that show how I plan, design and build full stack web applications. Select a project to view the details."
          />
          {profile.socials.github && (
            <Reveal>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className={buttonClasses({ variant: 'secondary' })}
              >
                <FaGithub className="size-4" />
                More on GitHub
              </a>
            </Reveal>
          )}
        </div>
      </div>

      <div data-slide-carousel className="mt-14">
        <div
          ref={viewportRef}
          className={cn(
            'carousel-mask cursor-grab touch-pan-y select-none overflow-hidden py-6 active:cursor-grabbing',
          )}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={(e) => {
            // A drag that ends over a card should not open it.
            if (spin.current.suppressClick) {
              e.preventDefault()
              e.stopPropagation()
              spin.current.suppressClick = false
            }
          }}
          onDragStart={(e) => e.preventDefault()}
          onFocus={onFocusCard}
          onBlur={() => setPaused(false)}
        >
          <div ref={trackRef} data-carousel-track className="relative flex w-max will-change-transform">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 || undefined}
                className="flex gap-7 pr-7 xl:gap-8 xl:pr-8"
              >
                {projects.map((project, i) => (
                  <li key={project.title} data-index={i} className="relative flex will-change-transform">
                    <ProjectCard project={project} hidden={copy === 1} onOpen={(card) => openProject(i, card)} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      <ProjectDialog
        project={active === null ? null : projects[active]}
        index={active ?? 0}
        total={projects.length}
        origin={origin}
        onClose={() => setActive(null)}
        onStep={stepProject}
      />
    </section>
  )
}
