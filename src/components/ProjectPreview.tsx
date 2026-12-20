import type { ProjectPreviewKind } from '../data/portfolio'
import { cn } from '../lib/cn'

const PATHS: Record<ProjectPreviewKind, string> = {
  portfolio: '/portfolio',
  hotel: '/admin/reservations',
  travel: '/tours/coron',
  helpdesk: '/desk/tickets',
}

/** Stylized, illustrative UI mock-up for a project card (no screenshots needed). */
export function ProjectPreview({ kind }: { kind: ProjectPreviewKind }) {
  return (
    <div aria-hidden data-theme="dark" className="flex size-full flex-col overflow-hidden rounded-2xl bg-space-950 ring-1 ring-white/5">
      <div className="flex items-center gap-1.5 border-b border-white/5 px-3.5 py-2.5">
        <span className="size-2 rounded-full bg-coral/80" />
        <span className="size-2 rounded-full bg-amber/80" />
        <span className="size-2 rounded-full bg-mint/80" />
        <span className="ml-3 truncate rounded-full bg-white/5 px-3 py-0.5 font-mono text-[10px] text-subtle">{PATHS[kind]}</span>
      </div>
      <div className="relative flex-1 overflow-hidden">
        {kind === 'portfolio' && <PortfolioMock />}
        {kind === 'hotel' && <HotelMock />}
        {kind === 'travel' && <TravelMock />}
        {kind === 'helpdesk' && <HelpdeskMock />}
      </div>
    </div>
  )
}

function PortfolioMock() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_-10%,rgb(139_123_255/0.22),transparent_60%)]">
      <div className="absolute left-1/2 top-[9%] flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/[0.06] px-2 py-1.5 ring-1 ring-white/10">
        <span className="size-2.5 rounded-[30%] bg-violet" />
        <span className="h-1.5 w-7 rounded-full bg-violet/80" />
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-1.5 w-5 rounded-full bg-white/20" />
        ))}
      </div>
      <div className="absolute left-[8%] top-[33%] w-[48%] space-y-2">
        <span className="block h-1.5 w-1/3 rounded-full bg-cyan/60" />
        <span className="block h-3 w-full rounded-full bg-white/80 sm:h-4" />
        <span className="block h-3 w-4/5 rounded-full bg-linear-to-r from-violet to-cyan sm:h-4" />
        <span className="block h-1.5 w-full rounded-full bg-white/15" />
        <span className="block h-1.5 w-5/6 rounded-full bg-white/15" />
        <div className="flex gap-2 pt-1.5">
          <span className="clay-violet h-4 w-14 rounded-full sm:h-5" />
          <span className="h-4 w-12 rounded-full bg-white/10 sm:h-5" />
        </div>
      </div>
      <div className="clay-sm absolute right-[9%] top-[28%] w-[30%] rounded-xl p-2">
        <div className="space-y-1 rounded-lg bg-black/25 p-2">
          <span className="block h-1 w-3/4 rounded-full bg-violet-soft/70" />
          <span className="block h-1 w-1/2 rounded-full bg-cyan/60" />
          <span className="block h-1 w-2/3 rounded-full bg-amber/60" />
          <span className="block h-1 w-1/3 rounded-full bg-mint/60" />
        </div>
        <div className="mt-2 flex gap-1">
          {['bg-cyan/70', 'bg-violet/70', 'bg-mint/70', 'bg-amber/70'].map((c) => (
            <span key={c} className={`size-2.5 rounded ${c}`} />
          ))}
        </div>
      </div>
    </div>
  )
}

const BOOKED = new Set([2, 3, 4, 9, 10, 16, 17, 18, 19, 24])
const CHECK_IN = new Set([7, 12, 22])
const ROOMS = [
  { gradient: 'from-cyan/50 to-violet/40', status: 'Available', statusClass: 'bg-mint/15 text-mint' },
  { gradient: 'from-amber/50 to-pink/40', status: 'Booked', statusClass: 'bg-violet/20 text-violet-soft' },
]

function HotelMock() {
  return (
    <div className="absolute inset-0 flex gap-3 p-3.5">
      <div className="flex w-[11%] flex-col items-center gap-2.5 rounded-xl bg-white/[0.03] py-3">
        <span className="clay-cyan size-4 rounded-md" />
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="size-3 rounded-md bg-white/15" />
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <span className="h-2.5 w-2/5 rounded-full bg-white/70" />
          <span className="clay-cyan h-4 w-14 rounded-full" />
        </div>
        <div className="grid flex-1 grid-cols-7 gap-1">
          {Array.from({ length: 28 }, (_, i) => (
            <span
              key={i}
              className={cn('rounded-[4px]', BOOKED.has(i) ? 'bg-violet/70' : CHECK_IN.has(i) ? 'bg-cyan/70' : 'bg-white/[0.05]')}
            />
          ))}
        </div>
      </div>
      <div className="hidden w-[30%] flex-col gap-2.5 sm:flex">
        {ROOMS.map((room) => (
          <div key={room.status} className="flex flex-1 flex-col gap-1.5 rounded-xl bg-white/[0.04] p-2">
            <span className={cn('block flex-1 rounded-lg bg-linear-to-br', room.gradient)} />
            <span className="h-1.5 w-3/4 rounded-full bg-white/60" />
            <div className="flex items-center justify-between gap-1">
              <span className="h-1.5 w-1/3 rounded-full bg-white/20" />
              <span className={cn('rounded-full px-1.5 text-[8px] font-semibold', room.statusClass)}>{room.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const STOPS: [number, number][] = [
  [52, 160],
  [138, 84],
  [224, 158],
]

function TravelMock() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(90%_80%_at_30%_40%,rgb(34_140_220/0.22),transparent_70%),linear-gradient(180deg,#081634,#060a22)]">
      {/* Map occupies the left ~62%; the itinerary panel sits on the right. */}
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <g fill="rgb(255 196 110 / 0.2)" stroke="rgb(255 196 110 / 0.45)" strokeWidth="1">
          <path d="M27 160 C 29 142, 57 134, 75 144 C 91 153, 83 176, 61 180 C 41 183, 25 175, 27 160 Z" />
          <path d="M114 84 C 114 68, 142 62, 158 70 C 172 78, 166 98, 146 102 C 128 105, 114 96, 114 84 Z" />
          <path d="M198 158 C 200 140, 228 134, 246 144 C 262 154, 254 176, 232 180 C 212 183, 196 174, 198 158 Z" />
        </g>
        <path
          d="M52 160 C 70 112, 104 86, 138 84 S 206 112, 224 158"
          fill="none"
          stroke="#ffc46e"
          strokeWidth="2"
          strokeDasharray="5 6"
          strokeLinecap="round"
        />
        {STOPS.map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="9" fill="rgb(255 196 110 / 0.2)" />
            <circle cx={cx} cy={cy} r="4.5" fill="#ffc46e" />
          </g>
        ))}
      </svg>
      <div className="absolute left-3 top-3 rounded-full bg-space-900/85 px-2.5 py-1 font-mono text-[9px] text-amber ring-1 ring-white/10">
        Coron, Palawan
      </div>
      <div className="absolute bottom-3 right-3 top-3 flex w-[34%] flex-col justify-center gap-2.5 rounded-xl bg-space-900/85 p-3 ring-1 ring-white/10">
        <span className="h-2 w-2/3 rounded-full bg-white/60" />
        {['Day 1', 'Day 2', 'Day 3'].map((day, i) => (
          <div key={day} className="flex items-center gap-2">
            <span
              className={cn(
                'rounded-md px-1.5 py-0.5 font-mono text-[8px] font-semibold',
                i === 0 ? 'bg-amber/20 text-amber' : 'bg-white/5 text-subtle',
              )}
            >
              {day}
            </span>
            <span className="h-1.5 flex-1 rounded-full bg-white/15" />
          </div>
        ))}
        <span className="clay-amber mt-1 h-4 w-full rounded-full" />
      </div>
    </div>
  )
}

const TICKETS = [
  { status: 'Open', statusClass: 'bg-pink/15 text-pink', avatar: 'from-pink to-violet' },
  { status: 'In progress', statusClass: 'bg-amber/15 text-amber', avatar: 'from-amber to-pink' },
  { status: 'Resolved', statusClass: 'bg-mint/15 text-mint', avatar: 'from-cyan to-mint' },
  { status: 'Resolved', statusClass: 'bg-mint/15 text-mint', avatar: 'from-violet to-cyan' },
  { status: 'Open', statusClass: 'bg-pink/15 text-pink', avatar: 'from-amber to-mint' },
  { status: 'In progress', statusClass: 'bg-amber/15 text-amber', avatar: 'from-cyan to-violet' },
]

function HelpdeskMock() {
  return (
    <div className="absolute inset-0 flex flex-col gap-2 p-3.5">
      <div className="flex items-center justify-between pb-1">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-20 rounded-full bg-white/70" />
          <span className="rounded-full bg-pink/15 px-1.5 font-mono text-[8px] text-pink">3 new</span>
        </div>
        <span className="clay-pink h-4 w-16 rounded-full" />
      </div>
      {TICKETS.map((ticket, i) => (
        <div key={i} className="flex items-center gap-2.5 rounded-xl bg-white/[0.04] px-2.5 py-2">
          <span className={cn('size-5 shrink-0 rounded-full bg-linear-to-br', ticket.avatar)} />
          <div className="min-w-0 flex-1 space-y-1">
            <span className="block h-1.5 w-3/5 rounded-full bg-white/60" />
            <span className="block h-1.5 w-2/5 rounded-full bg-white/15" />
          </div>
          <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-[8px] font-semibold', ticket.statusClass)}>{ticket.status}</span>
        </div>
      ))}
    </div>
  )
}
