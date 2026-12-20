import { useEffect, useState } from 'react'
import { getTheme, type Theme } from './theme'

/** The current theme, updated whenever the toggle changes `data-theme` on <html>. */
export function useTheme(): Theme {
  const [theme, setTheme] = useState<Theme>(getTheme)
  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(getTheme()))
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [])
  return theme
}
