import { ArrowUpRight, Mail } from 'lucide-react'
import { contact, ui } from '../data.js'
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './BrandIcons.jsx'
import SectionHeading from './SectionHeading.jsx'

// Maps a contact card's id from data.js to the icon shown on it.
const contactIcons = {
  email: Mail,
  whatsapp: WhatsAppIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
}

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="contact-title"
          eyebrow={contact.eyebrow}
          title={contact.title}
          subtitle={contact.subtitle}
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {contact.cards.map((card) => {
            const Icon = contactIcons[card.id] ?? Mail

            return (
              <a
                key={card.id}
                href={card.href}
                target="_blank"
                rel="noreferrer"
                className="group flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:border-teal-300 hover:shadow-md hover:shadow-slate-200/70 motion-safe:hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-800 dark:hover:shadow-black/20"
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-400/10 dark:text-teal-400"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-700 motion-reduce:transform-none dark:text-slate-500 dark:group-hover:text-teal-400"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-6">
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    {card.label}
                  </p>
                  <p className="mt-1 text-[0.95rem] leading-6 font-semibold break-words text-slate-900 dark:text-slate-50">
                    {card.value}
                  </p>
                </div>

                {/* Screen-reader-only hint; keeps the visible text as the link's main label. */}
                <span className="sr-only">({ui.opensInNewTab})</span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
