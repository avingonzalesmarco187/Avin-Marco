import { ArrowUp } from 'lucide-react'
import { profile } from '../data/portfolio'
import { scrollToId } from '../lib/scroll'
import { buttonClasses } from './ui'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/[0.06] py-10">
      <div className="shell flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <p className="font-display font-semibold text-ink">{profile.name}</p>
          <p className="text-xs text-subtle">{profile.title}</p>
        </div>
        <p className="text-sm text-subtle">© {year} · Designed &amp; built with React, TypeScript &amp; Tailwind CSS.</p>
        <button type="button" onClick={() => scrollToId('home')} className={buttonClasses({ variant: 'secondary' })}>
          <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          Back to top
        </button>
      </div>
    </footer>
  )
}
