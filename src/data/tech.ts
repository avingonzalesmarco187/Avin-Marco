import type { IconType } from 'react-icons'
import { SiClaude, SiCss, SiJavascript, SiLaravel, SiReact, SiSupabase, SiTailwindcss, SiTypescript } from 'react-icons/si'

export type TechId = 'react' | 'typescript' | 'javascript' | 'tailwind' | 'css' | 'laravel' | 'supabase' | 'claude'

export type Tech = {
  name: string
  icon: IconType
  /** Brand color, tuned slightly for legibility on dark clay. */
  color: string
}

export const TECH: Record<TechId, Tech> = {
  react: { name: 'React', icon: SiReact, color: '#61DAFB' },
  typescript: { name: 'TypeScript', icon: SiTypescript, color: '#4A8FE7' },
  javascript: { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  tailwind: { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
  css: { name: 'CSS', icon: SiCss, color: '#A67BFF' },
  laravel: { name: 'Laravel', icon: SiLaravel, color: '#FF4A3D' },
  supabase: { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
  claude: { name: 'Claude', icon: SiClaude, color: '#E0896A' },
}
