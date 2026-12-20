import { technicalSkills } from '../data/portfolio'
import { TECH } from '../data/tech'
import { ClayCard } from '../components/ClayCard'
import { Marquee } from '../components/Marquee'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function Skills() {
  return (
    <section id="skills" className="relative py-20 lg:py-24">
      <div className="shell">
        <SectionHeading
          align="center"
          index="02"
          eyebrow="Skills"
          title="Technical skills"
          description="The technologies I use to build modern, full stack web applications."
        />
      </div>

      {/* Endless sideways-scrolling strip of the skills (pauses on hover). */}
      <Reveal className="mt-12">
        <Marquee duration={30} gap="1.25rem" className="py-6">
          {[...technicalSkills, ...technicalSkills].map((skill, i) => (
            <span
              key={`${skill.name}-${i}`}
              className="clay-sm flex shrink-0 items-center gap-3 rounded-2xl py-3 pl-3 pr-5 text-sm font-semibold text-ink"
            >
              <span className="flex gap-1.5">
                {skill.icons.map((id) => {
                  const { icon: Icon, color } = TECH[id]
                  return <Icon key={id} className="size-6" style={{ color }} aria-hidden />
                })}
              </span>
              {skill.name}
            </span>
          ))}
        </Marquee>
      </Reveal>

      <div className="shell">
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {technicalSkills.map((skill, i) => (
            <li key={skill.name}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <ClayCard className="flex h-full items-center gap-5 p-6 sm:p-7">
                  <div className="flex shrink-0 -space-x-3">
                    {skill.icons.map((id) => {
                      const { icon: Icon, color, name } = TECH[id]
                      return (
                        <span
                          key={id}
                          title={name}
                          className="clay-sm grid size-14 place-items-center rounded-2xl ring-4 ring-space-800/60"
                        >
                          <Icon className="size-7" style={{ color }} aria-hidden />
                        </span>
                      )
                    })}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">{skill.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{skill.description}</p>
                  </div>
                </ClayCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
