import { ArrowUp } from 'lucide-react'
import { footer, site, ui } from '../data.js'
import { GitHubIcon, LinkedInIcon } from './BrandIcons.jsx'

const socialIcons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
}

// Computed once when the file loads, so the footer always shows the current year.
const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a href="#home" className="inline-flex h-11 items-center gap-2.5 rounded-xl">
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
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              {footer.tagline}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <ul className="flex items-center gap-2">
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
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-teal-300 hover:text-teal-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-teal-800 dark:hover:text-teal-400"
                    >
                      {Icon && <Icon className="h-5 w-5" />}
                    </a>
                  </li>
                )
              })}
            </ul>

            <a
              href="#home"
              className="inline-flex h-11 items-center gap-2 rounded-lg px-2 text-sm font-medium text-slate-600 transition-colors hover:text-teal-700 dark:text-slate-300 dark:hover:text-teal-400"
            >
              {footer.backToTop}
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-200 pt-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:text-slate-400">
          <p>
            © {year} {site.name}. {footer.rights}
          </p>
          <p>{footer.builtWith}</p>
        </div>
      </div>
    </footer>
  )
}
