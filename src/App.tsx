import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import { SmokeBackground } from './background/SmokeBackground'
import { SunnyBackground } from './background-sunny/SunnyBackground'
import { useTheme } from './theme/useTheme'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { ScrollProgress } from './components/ScrollProgress'
import { initSmoothScroll } from './lib/scroll'
import { About } from './sections/About'
import { Certificates } from './sections/Certificates'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

export default function App() {
  const theme = useTheme()
  useEffect(() => initSmoothScroll(), [])

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-violet focus:px-5 focus:py-2.5 focus:font-semibold focus:text-on-accent"
      >
        Skip to content
      </a>
      {theme === 'light' ? <SunnyBackground /> : <SmokeBackground />}
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
