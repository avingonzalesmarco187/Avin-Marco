/**
 * All of the portfolio's content lives here — edit this file to update the site.
 */
import {
  CodeXml,
  GraduationCap,
  Layers,
  MapPin,
  PanelsTopLeft,
  Server,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import type { IconType } from 'react-icons'
import { SiAnthropic, SiCisco, SiFreecodecamp, SiGoogle, SiMeta } from 'react-icons/si'
import type { TechId } from './tech'

export type Tone = 'violet' | 'cyan' | 'pink' | 'amber' | 'mint'

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof navLinks)[number]['id']

export const profile = {
  name: 'Al-Avin Gonzales Marco',
  firstName: 'Al-Avin',
  lastName: 'Gonzales Marco',
  initials: 'AM',
  title: 'Full Stack Web Developer',
  roles: [
    'Full Stack Web Developer',
    'React & TypeScript Developer',
    'Laravel & Supabase Builder',
    'Clean Code Enthusiast',
  ],
  intro:
    'I build clean, responsive and user-friendly web applications with React, TypeScript, Tailwind CSS, Laravel and Supabase, with a focus on maintainable code, great user experience and continuous learning.',
  location: 'Makati City, Metro Manila, Philippines',
  locationShort: 'Makati City, PH',
  email: 'avingonzalesmarco@gmail.com',
  phone: '+63 908 356 7358',
  phoneHref: 'tel:+639083567358',
  availability: 'Open to internships & junior roles',
  /** Put your CV in /public (e.g. public/resume.pdf) and set this to 'resume.pdf' (no leading slash) to show a "Download CV" button. */
  resumeUrl: '',
  /** Put a photo in /public (e.g. public/profile.jpg) and set this to 'profile.jpg' (no leading slash) to show your photo instead of the initials badge. */
  photoUrl: '',
  /** Add your profile URLs to show them on the site. Empty values are hidden. */
  socials: {
    github: '',
    linkedin: '',
  },
}

export const about = {
  paragraphs: [
    "I'm an aspiring Full Stack Web Developer and a Bachelor of Science in Information Technology student at AMA in Makati City. I love turning ideas into fast, accessible and responsive web apps — from polished React interfaces to the Laravel and Supabase logic that powers them.",
    'My interest in development started with curiosity about how websites and apps work behind the scenes. Today I enjoy the whole process: designing interfaces, structuring data, building APIs and seeing a project come together end to end.',
    "Today I'm sharpening my skills every day, building projects, and looking for a team where I can contribute, keep learning and ship products people genuinely enjoy using.",
  ],
  facts: [
    { icon: MapPin, label: 'Based in', value: 'Makati City, PH' },
    { icon: GraduationCap, label: 'Studying', value: 'BSIT · AMA Makati' },
    { icon: CodeXml, label: 'Focus', value: 'Full Stack Web Dev' },
    { icon: Layers, label: 'Interests', value: 'Web apps & UI design' },
  ] satisfies { icon: LucideIcon; label: string; value: string }[],
}

export const highlights: { icon: LucideIcon; tone: Tone; title: string; text: string }[] = [
  {
    icon: PanelsTopLeft,
    tone: 'violet',
    title: 'Responsive Interfaces',
    text: 'Mobile-first, pixel-careful UIs built with React, TypeScript and Tailwind CSS.',
  },
  {
    icon: Server,
    tone: 'cyan',
    title: 'Full Stack Foundations',
    text: 'Backend logic and databases with PHP Laravel and Supabase.',
  },
  {
    icon: CodeXml,
    tone: 'pink',
    title: 'Clean, Maintainable Code',
    text: 'Readable, type-safe code with TypeScript and reusable, well-structured components.',
  },
  {
    icon: Sparkles,
    tone: 'amber',
    title: 'Fast, Curious Learner',
    text: 'Committed to continuous learning, using AI tools like Claude to work more efficiently.',
  },
]

/** Technical skills, exactly as listed on the resume. `icons` shows one or two logos per skill. */
export const technicalSkills: { name: string; icons: TechId[]; description: string }[] = [
  { name: 'React', icons: ['react'], description: 'Building reusable, component-based user interfaces.' },
  { name: 'CSS / Tailwind', icons: ['css', 'tailwind'], description: 'Responsive, mobile-first layouts and styling.' },
  { name: 'JavaScript / TypeScript', icons: ['javascript', 'typescript'], description: 'Interactive web logic with type-safe code.' },
  { name: 'PHP Laravel', icons: ['laravel'], description: 'Server-side web applications and REST APIs.' },
  { name: 'Supabase', icons: ['supabase'], description: 'Database, authentication and file storage.' },
  { name: 'Claude', icons: ['claude'], description: 'AI-assisted coding, debugging and learning.' },
]

export type ProjectPreviewKind = 'portfolio' | 'hotel' | 'travel' | 'helpdesk'

export type Project = {
  title: string
  category: string
  description: string
  tags: string[]
  /** "Live" for shipped work. Swap concept builds for your own projects as you finish them. */
  status: 'Live' | 'In Progress' | 'Concept'
  preview: ProjectPreviewKind
  liveUrl?: string
  codeUrl?: string
}

export const projects: Project[] = [
  {
    title: 'Personal Portfolio Website',
    category: 'Personal Website',
    description:
      'This website: a responsive personal portfolio with smooth scrolling, section navigation and interactive animations, optimized for screens from mobile up to 1920×1080.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    status: 'Live',
    preview: 'portfolio',
  },
  {
    title: 'Hotel Reservation System',
    category: 'Full Stack Web App',
    description:
      'A booking platform for small hotels and guest houses with room availability, reservations, check-in/check-out tracking and an admin dashboard for managing bookings.',
    tags: ['Laravel', 'PHP', 'Supabase', 'Tailwind CSS'],
    status: 'Concept',
    preview: 'hotel',
  },
  {
    title: 'Island Tour Planner',
    category: 'Web App',
    description:
      'Helps travelers discover island-hopping tours, build day-by-day itineraries and request bookings, with tour data and availability stored in Supabase.',
    tags: ['React', 'TypeScript', 'Supabase'],
    status: 'Concept',
    preview: 'travel',
  },
  {
    title: 'Concierge Help Desk',
    category: 'Internal Tool',
    description:
      'A ticketing dashboard where support requests are logged, assigned and resolved, with real-time status updates so no request slips through the cracks.',
    tags: ['React', 'Supabase Realtime', 'Tailwind CSS'],
    status: 'Concept',
    preview: 'helpdesk',
  },
]

export type Job = {
  role: string
  company: string
  location: string
  period: string
  points: string[]
  skills: string[]
  tone: Tone
}

export const experience: Job[] = [
  {
    role: 'Front Office Staff',
    company: 'Sunlight Guest Hotel',
    location: 'Coron, Palawan',
    period: '2022 — 2023',
    points: ['Managed guest check-ins, check-outs and reservations.', 'Delivered high-quality, personalized customer service.'],
    skills: ['Reservations', 'Guest Relations', 'Customer Service'],
    tone: 'violet',
  },
  {
    role: 'Help Desk / Concierge',
    company: 'Calle Real Hotels',
    location: 'Coron, Palawan',
    period: '2023',
    points: ['Assisted guests with services, requests and inquiries.'],
    skills: ['Help Desk', 'Guest Support', 'Communication'],
    tone: 'cyan',
  },
  {
    role: 'Front Office Staff',
    company: 'Paolyn Houseboat',
    location: 'Coron Island, Palawan',
    period: '2023',
    points: ['Ensured guest satisfaction through attentive, friendly support.'],
    skills: ['Guest Satisfaction', 'Support'],
    tone: 'pink',
  },
  {
    role: 'Front Office Staff',
    company: 'Dream Travel and Tour',
    location: 'Coron, Palawan',
    period: '2017 — 2018',
    points: ['Assisted clients with bookings and travel arrangements.', 'Provided front desk support.'],
    skills: ['Bookings', 'Travel Planning', 'Front Desk'],
    tone: 'amber',
  },
]

export const education = {
  degree: 'Bachelor of Science in Information Technology',
  school: 'AMA',
  location: 'Makati City',
  period: 'June 2025 — Present',
  status: 'Currently enrolled',
  focus: ['Web Development', 'Programming', 'Databases'],
}

export type Certificate = {
  title: string
  issuer: string
  icon: IconType
  /** Logo color, tuned for legibility on dark clay. */
  color: string
  skills: string[]
  /** Change to 'Earned' — and add `date` and `credentialUrl` — once you complete it. */
  status: 'Earned' | 'In progress' | 'Planned'
  date?: string
  credentialUrl?: string
}

/**
 * Real certification programs that fit this stack, shown as a learning roadmap.
 * Nothing here is claimed as earned: when you finish one, set status to 'Earned'
 * and add the date and verification link so recruiters can check it.
 */
export const certificates: Certificate[] = [
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    icon: SiFreecodecamp,
    color: '#E6E6EF',
    skills: ['HTML5', 'CSS', 'Accessibility'],
    status: 'Planned',
  },
  {
    title: 'JavaScript Essentials 1',
    issuer: 'Cisco Networking Academy',
    icon: SiCisco,
    color: '#3CB4E5',
    skills: ['JavaScript', 'Programming Basics'],
    status: 'Planned',
  },
  {
    title: 'Meta Front-End Developer Professional Certificate',
    issuer: 'Meta · Coursera',
    icon: SiMeta,
    color: '#3B8BFF',
    skills: ['React', 'JavaScript', 'UX/UI'],
    status: 'Planned',
  },
  {
    title: 'Relational Database',
    issuer: 'freeCodeCamp',
    icon: SiFreecodecamp,
    color: '#E6E6EF',
    skills: ['PostgreSQL', 'SQL', 'Git'],
    status: 'Planned',
  },
  {
    title: 'Google IT Support Professional Certificate',
    issuer: 'Google · Coursera',
    icon: SiGoogle,
    color: '#5B9CFF',
    skills: ['Troubleshooting', 'Networking', 'IT Fundamentals'],
    status: 'Planned',
  },
  {
    title: 'AI Fluency: Framework & Foundations',
    issuer: 'Anthropic',
    icon: SiAnthropic,
    color: '#F0E6DA',
    skills: ['AI Collaboration', 'Responsible AI'],
    status: 'Planned',
  },
]

/** What I focus on as a developer (Education & journey section). */
export const devFocus: { title: string; text: string }[] = [
  { title: 'Full stack web apps', text: 'React frontends backed by Laravel APIs and Supabase databases.' },
  { title: 'Clean, type-safe code', text: 'TypeScript, reusable components and readable project structure.' },
  { title: 'Responsive UI', text: 'Mobile-first layouts with Tailwind CSS that work on every screen.' },
  { title: 'AI-assisted development', text: 'Using Claude to plan, debug and learn faster, while understanding every line.' },
]

/** Topics I'm learning next. */
export const learningNext = ['Git & GitHub', 'REST API design', 'Testing', 'Authentication', 'Deployment']
