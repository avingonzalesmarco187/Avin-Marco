import { motion, type Variants } from 'motion/react'
import { ArrowRight, Download, GraduationCap, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/portfolio'
import { HeroVisual } from '../components/HeroVisual'
import { SectionLink } from '../components/SectionLink'
import { Typewriter } from '../components/Typewriter'
import { buttonClasses } from '../components/ui'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-x-clip pb-24 pt-32 lg:pb-20 lg:pt-28">
      <div className="shell grid items-center gap-16 lg:max-w-none lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:px-[10%]">
        <motion.div variants={container} initial="hidden" animate="show" className="relative z-10">
          <motion.div variants={item}>
            <span className="clay-sm inline-flex items-center gap-2.5 rounded-full py-2 pl-3 pr-4 text-xs font-medium text-ink sm:text-sm">
              <span className="relative flex size-2.5">
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-mint" />
                <span className="relative size-2.5 rounded-full bg-mint" />
              </span>
              {profile.availability}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-8 font-display text-[2.5rem] font-bold leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-[3.5rem] xl:text-[4.25rem] 2xl:text-[4.75rem]"
          >
            <span className="block">{profile.firstName}</span>
            <span className="gradient-text block pb-1">{profile.lastName}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 flex min-h-9 items-center font-display text-xl font-semibold text-ink/90 sm:text-2xl xl:text-[1.75rem]"
          >
            <Typewriter words={profile.roles} />
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <SectionLink to="projects" className={buttonClasses({ size: 'lg' })}>
              View projects
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </SectionLink>
            <SectionLink to="contact" className={buttonClasses({ variant: 'secondary', size: 'lg' })}>
              <Mail className="size-4" />
              Contact me
            </SectionLink>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} download className={buttonClasses({ variant: 'secondary', size: 'lg' })}>
                <Download className="size-4" />
                Download CV
              </a>
            )}
          </motion.div>

          <motion.ul variants={item} className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted">
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-violet" />
              {profile.locationShort}
            </li>
            <li className="flex items-center gap-2">
              <GraduationCap className="size-4 text-violet" />
              BS Information Technology · AMA
            </li>
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        >
          <HeroVisual />
        </motion.div>
      </div>

      <SectionLink
        to="about"
        aria-label="Scroll to the About section"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.35em] text-subtle transition-colors hover:text-ink lg:tall:flex"
      >
        <span className="clay-sm flex h-11 w-7 justify-center rounded-full pt-2">
          <span className="h-2 w-1 animate-scroll-dot rounded-full bg-cyan" />
        </span>
        Scroll
      </SectionLink>
    </section>
  )
}
