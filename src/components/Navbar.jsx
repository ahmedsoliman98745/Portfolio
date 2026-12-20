import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, site, ui } from '../data.js'
import ThemeToggle from './ThemeToggle.jsx'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Let visitors close the mobile menu with the Escape key.
  useEffect(() => {
    if (!menuOpen) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
      <nav
        aria-label={nav.ariaLabel}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <a
          href="#home"
          onClick={closeMenu}
          className="inline-flex h-11 items-center gap-2.5 rounded-xl"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-sm font-bold tracking-tight text-white dark:bg-teal-400 dark:text-slate-950"
          >
            {site.initials}
          </span>
          <span className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {site.shortName}
          </span>
        </a>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Desktop navigation */}
          <ul className="hidden items-center gap-1 md:flex">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex h-11 items-center rounded-lg px-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? ui.closeMenu : ui.openMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 md:hidden dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation: hidden with CSS on md+ screens */}
      <div
        id="mobile-menu"
        className={`${
          menuOpen ? 'block' : 'hidden'
        } max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white md:hidden dark:border-slate-800 dark:bg-slate-950`}
      >
        <ul className="mx-auto max-w-6xl space-y-1 px-5 py-4 sm:px-8">
          {nav.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={closeMenu}
                className="block rounded-xl px-4 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
