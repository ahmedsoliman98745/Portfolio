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
    <header className="navbar">
      <nav aria-label={nav.ariaLabel} className="navbar-inner">
        <a href="#home" onClick={closeMenu} className="brand">
          {site.name}
        </a>

        <div className="navbar-controls">
          {/* Desktop links: hidden below 1024px, where the mobile button takes over. */}
          <ul className="nav-links" role="list">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-pill">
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
            className="icon-button menu-toggle"
          >
            {menuOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="mobile-menu">
          <ul className="mobile-links" role="list">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu} className="mobile-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
