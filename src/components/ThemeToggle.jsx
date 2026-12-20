import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { ui } from '../data.js'

// Browser bar colour for each theme, matching --bg in index.css.
const themeColors = { dark: '#0a0908', light: '#f3eee5' }

// The inline script in index.html has already added "dark" or "light" to <html>,
// so React can read the starting theme straight from there.
function getInitialTheme() {
  return document.documentElement.classList.contains('light') ? 'light' : 'dark'
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme)

  // Keep the <html> classes, localStorage and browser bar colour in sync.
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.classList.toggle('light', theme === 'light')
    root.style.colorScheme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Storage can be blocked in private mode; the theme still switches for this visit.
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', themeColors[theme])
  }, [theme])

  const isDark = theme === 'dark'
  const label = isDark ? ui.switchToLight : ui.switchToDark

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={label}
      title={label}
      className="icon-button theme-toggle"
    >
      {isDark ? (
        <Sun size={17} aria-hidden="true" />
      ) : (
        <Moon size={17} aria-hidden="true" />
      )}
    </button>
  )
}
