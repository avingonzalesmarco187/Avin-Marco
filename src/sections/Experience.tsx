import { Briefcase, CircleCheck, GraduationCap, MapPin } from 'lucide-react'
import { devFocus, education, experience, learningNext } from '../data/portfolio'
import { ClayCard } from '../components/ClayCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="relative py-20 lg:py-24">
      <div className="shell">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="Experience & education"
          description="My work history, my studies in Information Technology and where I'm focusing my growth as a developer."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-12">
          <ol className="relative space-y-7">
            <span
              aria-hidden
              className="absolute bottom-8 left-[1.375rem] top-8 w-px bg-linear-to-b from-violet/70 via-cyan/40 to-transparent"
            />
            {experience.map((job, i) => (
              <li key={`${job.company}-${job.period}`} className="relative pl-16 sm:pl-20">
                <span aria-hidden className="clay-sm absolute left-0 top-7 grid size-11 place-items-center rounded-full">
                  <Briefcase className="size-5 text-violet-soft" />
                </span>
                <Reveal delay={i * 0.05}>
                  <ClayCard className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">{job.role}</h3>
                        <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                          <span className="inline-flex items-center gap-1.5 font-medium text-violet-soft">
                            <Briefcase className="size-3.5" />
                            {job.company}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="size-3.5" />
                            {job.location}
                          </span>
                        </p>
                      </div>
                      <span className="clay-inset whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-xs text-cyan">
                        {job.period}
                      </span>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {job.points.map((point) => (
                        <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {job.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-full bg-white/[0.04] px-3 py-1 text-xs font-medium text-muted ring-1 ring-white/10"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </ClayCard>
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <ClayCard className="relative overflow-hidden p-7 sm:p-8">
                <div className="relative">
                  <div className="flex items-center gap-4">
                    <span className="clay-violet grid size-12 place-items-center rounded-2xl text-on-accent">
                      <GraduationCap className="size-6" />
                    </span>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">Education</p>
                      <p className="mt-1 text-sm text-muted">{education.period}</p>
                    </div>
                  </div>
                  <h3 className="mt-6 text-balance font-display text-xl font-semibold leading-snug text-ink">
                    {education.degree}
                  </h3>
                  <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                    <MapPin className="size-4 text-violet" />
                    {education.school} · {education.location}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-mint/10 px-3 py-1 text-xs font-medium text-mint ring-1 ring-mint/20">
                    <span className="relative flex size-2">
                      <span className="absolute inset-0 animate-pulse-ring rounded-full bg-mint" />
                      <span className="relative size-2 rounded-full bg-mint" />
                    </span>
                    {education.status}
                  </span>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {education.focus.map((area) => (
                      <li key={area} className="clay-inset rounded-full px-3.5 py-1.5 text-xs font-medium text-ink">
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </ClayCard>
            </Reveal>

            <Reveal delay={0.08}>
              <ClayCard className="p-7 sm:p-8">
                <h3 className="font-display text-lg font-semibold text-ink">Developer focus</h3>
                <p className="mt-1.5 text-sm text-muted">What I&apos;m building toward as a full stack developer.</p>
                <ul className="mt-6 space-y-3">
                  {devFocus.map(({ title, text }) => (
                    <li key={title} className="clay-inset flex gap-3 rounded-2xl px-4 py-3">
                      <CircleCheck className="mt-0.5 size-4 shrink-0 text-violet" />
                      <span>
                        <span className="block text-sm font-medium text-ink">{title}</span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-muted sm:text-sm">{text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">Learning next</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {learningNext.map((topic) => (
                    <li
                      key={topic}
                      className="rounded-full bg-white/[0.04] px-3 py-1 text-xs font-medium text-muted ring-1 ring-white/10"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </ClayCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
