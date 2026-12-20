import { ArrowUp } from 'lucide-react'
import { footer, site, ui } from '../data.js'
import { GitHubIcon, LinkedInIcon } from './BrandIcons.jsx'

const socialIcons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
}

// First name for the giant decorative watermark above the footer links.
const firstName = site.shortName.split(' ')[0]

// Computed once when the file loads, so the footer always shows the current year.
const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      {/* Decorative watermark filled with a gold-to-transparent gradient. */}
      <div className="watermark-wrap" aria-hidden="true">
        <span className="watermark">{firstName}</span>
      </div>

      <div className="container footer-inner">
        <div className="footer-top">
          <div>
            <a href="#home" className="footer-brand">
              {site.shortName}
            </a>
            <p className="footer-tagline">{footer.tagline}</p>
          </div>

          <div className="footer-side">
            <ul className="footer-socials" role="list">
              {footer.socials.map((social) => {
                const Icon = socialIcons[social.id]

                return (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${social.label} (${ui.opensInNewTab})`}
                      title={social.label}
                      className="icon-button"
                    >
                      {Icon && <Icon className="icon-svg" />}
                    </a>
                  </li>
                )
              })}
            </ul>

            <a href="#home" className="footer-top-link">
              {footer.backToTop}
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} {site.name}. {footer.rights}
          </p>
          <p>{footer.builtWith}</p>
        </div>
      </div>
    </footer>
  )
}
