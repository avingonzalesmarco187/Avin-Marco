import { Mail, Phone } from 'lucide-react'
import { about, highlights, profile } from '../data/portfolio'
import { Avatar } from '../components/Avatar'
import { ClayCard } from '../components/ClayCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { buttonClasses, toneClass } from '../components/ui'
import { cn } from '../lib/cn'

export function About() {
  return (
    <section id="about" className="relative py-20 lg:py-24">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <ClayCard className="relative flex h-full flex-col justify-center overflow-hidden p-7 sm:p-9">

            <div className="relative flex flex-col items-center text-center">
              <Avatar
                initials={profile.initials}
                name={profile.name}
                photoUrl={profile.photoUrl}
                className="mt-5 w-36 sm:w-44"
              />
              <p className="mt-9 font-display text-2xl font-bold text-ink">{profile.name}</p>
              <p className="mt-1.5 font-medium text-violet-soft">{profile.title}</p>
              <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-mint/10 px-3 py-1 text-xs font-medium text-mint ring-1 ring-mint/20">
                <span className="size-1.5 rounded-full bg-mint" />
                {profile.availability}
              </span>
            </div>

            <dl className="clay-inset relative mt-8 divide-y divide-white/5 rounded-2xl px-5">
              {about.facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center justify-between gap-4 py-3.5 text-sm">
                  <dt className="flex items-center gap-2.5 text-subtle">
                    <Icon className="size-4 text-violet" />
                    {label}
                  </dt>
                  <dd className="text-right font-medium text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="relative mt-6 grid grid-cols-2 gap-3">
              <a href={`mailto:${profile.email}`} className={buttonClasses({ variant: 'secondary' })}>
                <Mail className="size-4" />
                Email
              </a>
              <a href={profile.phoneHref} className={buttonClasses({ variant: 'secondary' })}>
                <Phone className="size-4" />
                Call
              </a>
            </div>
          </ClayCard>
        </Reveal>

        <div className="lg:col-span-7">
          <SectionHeading
            index="01"
            eyebrow="About Me"
            title={
              <>
                Passionate about <br className="hidden sm:block" />
                <span className="gradient-text">building for the web.</span>
              </>
            }
          />
          <div className="mt-7 space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {about.paragraphs.map((paragraph, i) => (
              <Reveal key={i} delay={0.04 * i}>
                <p className="text-pretty">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, tone, title, text }, i) => (
              <Reveal key={title} delay={0.06 * i} className="h-full">
                <ClayCard className="flex h-full gap-4 rounded-3xl p-5 sm:p-6">
                  <span className={cn(toneClass[tone], 'grid size-11 shrink-0 place-items-center rounded-2xl')}>
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
                  </div>
                </ClayCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
