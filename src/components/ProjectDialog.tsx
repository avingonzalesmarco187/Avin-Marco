import { useEffect, useLayoutEffect, useRef, type MouseEvent } from 'react'
import { animate, stagger } from 'animejs'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import type { Project } from '../data/portfolio'
import { lockScroll, unlockScroll } from '../lib/scroll'
import { cn } from '../lib/cn'
import { ProjectPreview } from './ProjectPreview'
import { buttonClasses } from './ui'

export const STATUS_STYLES: Record<Project['status'], string> = {
  Live: 'bg-mint/10 text-mint ring-mint/25',
  'In Progress': 'bg-amber/10 text-amber ring-amber/25',
  Concept: 'bg-violet/10 text-violet-soft ring-violet/25',
}

type ProjectDialogProps = {
  project: Project | null
  index: number
  total: number
  /** Screen rect of the card that was clicked; the panel grows out of it. */
  origin: DOMRect | null
  onClose: () => void
  onStep: (direction: 1 | -1) => void
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Offset from the panel's centre to the origin card's centre, used for the grow / shrink animation. */
function offsetTo(panel: HTMLElement, origin: DOMRect | null) {
  if (!origin) return { x: 0, y: 48 }
  const r = panel.getBoundingClientRect()
  return {
    x: origin.left + origin.width / 2 - (r.left + r.width / 2),
    y: origin.top + origin.height / 2 - (r.top + r.height / 2),
  }
}

export function ProjectDialog({ project, index, total, origin, onClose, onStep }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const closingRef = useRef(false)
  const stepRef = useRef<1 | -1>(1)
  const isOpen = project !== null

  // Open: show the modal, lock page scroll and grow the panel out of the clicked card.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const panel = panelRef.current
    const overlay = overlayRef.current
    if (!isOpen || !dialog || !panel || !overlay || dialog.open) return

    closingRef.current = false
    dialog.showModal()
    lockScroll()
    if (prefersReducedMotion()) return

    const { x, y } = offsetTo(panel, origin)
    animate(overlay, { opacity: [0, 1], duration: 450, ease: 'outQuad' })
    animate(panel, {
      translateX: [x, 0],
      translateY: [y, 0],
      scale: [0.12, 1],
      opacity: [0, 1],
      duration: 900,
      ease: 'outElastic(1, 0.85)',
    })
    if (bodyRef.current) {
      animate(bodyRef.current.querySelectorAll('[data-reveal]'), {
        opacity: [0, 1],
        translateY: [18, 0],
        delay: stagger(55, { start: 220 }),
        duration: 500,
        ease: 'outCubic',
      })
    }
  }, [isOpen, origin])

  // Stepping between projects inside the dialog slides the content.
  const title = project?.title
  const firstRender = useRef(true)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const body = bodyRef.current
    if (!title || !body || prefersReducedMotion() || closingRef.current) return
    animate(body.querySelectorAll('[data-reveal]'), {
      opacity: [0, 1],
      translateX: [stepRef.current * 28, 0],
      translateY: 0,
      delay: stagger(35),
      duration: 420,
      ease: 'outCubic',
    })
  }, [title])

  // Safety net: never leave the page scroll-locked.
  useEffect(() => () => unlockScroll(), [])

  const finishClose = () => {
    dialogRef.current?.close()
    unlockScroll()
    onClose()
  }

  const requestClose = () => {
    const panel = panelRef.current
    if (closingRef.current) return
    closingRef.current = true
    if (!panel || prefersReducedMotion()) {
      finishClose()
      return
    }
    const { x, y } = offsetTo(panel, origin)
    animate(overlayRef.current!, { opacity: 0, duration: 380, ease: 'inQuad' })
    animate(panel, {
      translateX: x,
      translateY: y,
      scale: 0.12,
      opacity: 0,
      duration: 420,
      ease: 'inBack(1.4)',
      onComplete: finishClose,
    })
  }

  const step = (direction: 1 | -1) => {
    stepRef.current = direction
    onStep(direction)
  }

  const handleDialogClick = (e: MouseEvent<HTMLDialogElement>) => {
    // Clicks on the empty area around the panel land on the overlay → close.
    if (e.target === e.currentTarget || e.target === overlayRef.current) requestClose()
  }

  const hasLinks = Boolean(project?.liveUrl || project?.codeUrl)

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      onCancel={(e) => {
        e.preventDefault()
        requestClose()
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1)
        if (e.key === 'ArrowLeft') step(-1)
      }}
      onClick={handleDialogClick}
      className="fixed inset-0 m-0 size-full max-h-none max-w-none place-items-center overflow-hidden bg-transparent p-3 text-ink backdrop:bg-transparent open:grid sm:p-6"
    >
      <div ref={overlayRef} className="absolute inset-0 bg-space-950/75 backdrop-blur-md" />

      {project && (
        <div
          ref={panelRef}
          data-lenis-prevent
          className="clay relative max-h-[calc(100svh-1.5rem)] w-full max-w-5xl overflow-y-auto rounded-[2rem] p-4 sm:max-h-[calc(100svh-3rem)] sm:p-6 lg:p-7"
        >
          <button
            type="button"
            onClick={requestClose}
            aria-label="Close project details"
            className="clay-sm absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full text-muted transition-colors hover:text-ink sm:right-5 sm:top-5"
          >
            <X className="size-5" />
          </button>

          <div ref={bodyRef} className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
            <div data-reveal className="relative">
              <div className="clay-inset aspect-[16/10] rounded-[1.4rem] p-2 sm:p-2.5">
                <ProjectPreview kind={project.preview} />
              </div>
            </div>

            <div className="flex flex-col pr-0 pt-2 lg:pr-6 lg:pt-4">
              <div data-reveal className="flex flex-wrap items-center gap-3 pr-12">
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

              <h3
                data-reveal
                id="project-dialog-title"
                className="mt-4 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
              >
                {project.title}
              </h3>
              <p data-reveal className="mt-4 text-pretty text-sm leading-relaxed text-muted sm:text-base">
                {project.description}
              </p>

              <ul data-reveal className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-white/[0.04] px-3 py-1 text-xs font-medium text-muted ring-1 ring-white/10"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div data-reveal className="mt-6 flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className={buttonClasses()}>
                    Live demo
                    <ArrowUpRight className="size-4" />
                  </a>
                )}
                {project.codeUrl && (
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonClasses({ variant: 'secondary' })}
                  >
                    <FaGithub className="size-4" />
                    Source code
                  </a>
                )}
                {!hasLinks && (
                  <p className="text-sm text-subtle">
                    {project.status === 'Live' ? "You're viewing this project now." : 'Case study coming soon.'}
                  </p>
                )}
              </div>

              <div data-reveal className="mt-auto flex items-center justify-between gap-3 pt-8">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="clay-sm inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                  <ArrowLeft className="size-4" />
                  Previous
                </button>
                <span className="font-mono text-xs tracking-[0.2em] text-subtle">
                  {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="clay-sm inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                  Next
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
