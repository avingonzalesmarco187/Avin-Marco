export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const META_COLORS: Record<Theme, string> = { dark: '#0a0c12', light: '#eef1f7' }

/** The theme currently applied to <html> (set before first paint by the script in index.html). */
export function getTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

/** Applies a theme to the page and remembers it for the next visit. */
export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META_COLORS[theme])
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this visit.
  }
}
