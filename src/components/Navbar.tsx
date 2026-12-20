import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/portfolio'
import { useActiveSection } from '../hooks/useActiveSection'
import { cn } from '../lib/cn'
import { ThemeToggle } from '../theme/ThemeToggle'
import { SectionLink } from './SectionLink'

const sectionIds = navLinks.map((link) => link.id)

/** Minimal floating clay pill, centered at the top of the page. */
export function Navbar() {
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const activeLabel = navLinks.find((link) => link.id === active)?.label ?? 'Home'

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-5">
      <AnimatePresence>
        {open && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="pointer-events-auto fixed inset-0 bg-space-950/60 backdrop-blur-sm md:hidden"
          />
        )}
      </AnimatePresence>

      <div className="pointer-events-auto relative">
        <motion.nav
          aria-label="Primary"
          initial={{ y: -32, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="clay-nav flex items-center gap-1 rounded-full p-1.5"
        >
          <ul className="hidden items-center md:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id
              return (
                <li key={link.id}>
                  <SectionLink
                    to={link.id}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'relative block rounded-full px-3 py-2 text-sm font-medium transition-colors duration-300 lg:px-4 xl:px-5',
                      isActive ? 'text-on-accent' : 'text-muted hover:text-ink',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden
                        className="clay-violet absolute inset-0 rounded-full"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </SectionLink>
                </li>
              )
            })}
          </ul>

          <span className="min-w-20 px-3 text-sm font-medium text-ink md:hidden">{activeLabel}</span>
          <span aria-hidden className="mx-1 hidden h-5 w-px bg-white/10 md:block" />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="clay-btn grid size-10 place-items-center rounded-full text-ink md:hidden"
          >
            {open ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
          </button>
        </motion.nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              key="menu"
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="clay absolute left-1/2 top-full mt-3 w-[min(86vw,20rem)] origin-top -translate-x-1/2 rounded-3xl p-2 md:hidden"
            >
              <ul className="flex flex-col">
                {navLinks.map((link) => {
                  const isActive = active === link.id
                  return (
                    <li key={link.id}>
                      <SectionLink
                        to={link.id}
                        onClick={close}
                        aria-current={isActive ? 'location' : undefined}
                        className={cn(
                          'flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors',
                          isActive ? 'clay-violet text-on-accent' : 'text-muted hover:text-ink',
                        )}
                      >
                        {link.label}
                        {isActive && <span className="size-1.5 rounded-full bg-on-accent" />}
                      </SectionLink>
                    </li>
                  )
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
