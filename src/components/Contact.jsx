import { ArrowUpRight, Mail } from 'lucide-react'
import { contact, ui } from '../data.js'
import useReveal from '../hooks/useReveal.js'
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './BrandIcons.jsx'
import SectionLabel from './SectionLabel.jsx'

// Maps a contact card's id from data.js to the icon shown inside its pill.
const contactIcons = {
  email: Mail,
  whatsapp: WhatsAppIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
}

export default function Contact() {
  const [ref, isVisible] = useReveal()

  return (
    <section id="contact" className="section section-lined" aria-labelledby="contact-title">
      <div className="container">
        <div
          ref={ref}
          className={`reveal contact-inner ${isVisible ? 'is-visible' : ''}`}
        >
          <SectionLabel number="05">{contact.eyebrow}</SectionLabel>

          <h2 id="contact-title" className="contact-title">
            {contact.title}
          </h2>

          <p className="contact-sub">{contact.subtitle}</p>

          <div className="contact-links">
            {contact.cards.map((card) => {
              const Icon = contactIcons[card.id] ?? Mail

              return (
                <a
                  key={card.id}
                  href={card.href}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-pill"
                >
                  <Icon className="contact-icon" />
                  <span className="contact-pill-label">{card.label}</span>
                  <span className="contact-value">{card.value}</span>
                  <ArrowUpRight className="contact-arrow" size={16} aria-hidden="true" />
                  <span className="sr-only">({ui.opensInNewTab})</span>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
