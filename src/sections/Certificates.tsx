import { ArrowUpRight, Award, CalendarDays } from 'lucide-react'
import { certificates, type Certificate } from '../data/portfolio'
import { ClayCard } from '../components/ClayCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { cn } from '../lib/cn'

const STATUS_STYLES: Record<Certificate['status'], string> = {
  Earned: 'bg-mint/10 text-mint ring-mint/25',
  'In progress': 'bg-amber/10 text-amber ring-amber/25',
  Planned: 'bg-violet/10 text-violet-soft ring-violet/25',
}

function CertificateCard({ certificate }: { certificate: Certificate }) {
  const { title, issuer, icon: Icon, color, skills, status, date, credentialUrl } = certificate
  const verified = status === 'Earned' && credentialUrl

  return (
    <ClayCard className="flex h-full flex-col p-6 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <span className="clay-sm grid size-14 shrink-0 place-items-center rounded-2xl">
          <Icon className="size-7" style={{ color }} />
        </span>
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1',
            STATUS_STYLES[status],
          )}
        >
          <span className="size-1.5 rounded-full bg-current" />
          {status}
        </span>
      </div>

      <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-cyan">{issuer}</p>
      <h3 className="mt-2 text-balance font-display text-lg font-semibold leading-snug text-ink sm:text-xl">{title}</h3>

      <ul className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li key={skill} className="rounded-full bg-white/[0.04] px-3 py-1 text-xs font-medium text-muted ring-1 ring-white/10">
            {skill}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] pt-5 text-sm">
          {verified ? (
            <>
              <span className="inline-flex items-center gap-2 text-subtle">
                <CalendarDays className="size-4" />
                {date}
              </span>
              <a
                href={credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 font-semibold text-violet-soft transition-colors hover:text-ink"
              >
                View credential
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </>
          ) : (
            <span className="inline-flex items-center gap-2 text-subtle">
              <Award className="size-4 text-violet" />
              {status === 'In progress' ? 'Currently in progress' : 'Planned'}
            </span>
          )}
        </div>
      </div>
    </ClayCard>
  )
}

export function Certificates() {
  return (
    <section id="certificates" className="relative py-20 lg:py-24">
      <div className="shell">
        <SectionHeading
          index="05"
          eyebrow="Credentials"
          title="Certificates & learning path"
          description="Industry certifications I'm working toward to deepen my full stack foundations. Earned credentials link straight to their verification pages."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {certificates.map((certificate, i) => (
            <Reveal key={certificate.title} delay={(i % 3) * 0.06} className="h-full">
              <CertificateCard certificate={certificate} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
