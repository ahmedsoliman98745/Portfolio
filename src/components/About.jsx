import { GraduationCap, Languages, MapPin } from 'lucide-react'
import { about } from '../data.js'
import SectionHeading from './SectionHeading.jsx'

// Maps a fact's id from data.js to the icon shown next to it.
const factIcons = {
  location: MapPin,
  education: GraduationCap,
  languages: Languages,
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start lg:gap-16">
        <div>
          <SectionHeading
            id="about-title"
            eyebrow={about.eyebrow}
            title={about.title}
          />
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
            {about.summary}
          </p>
        </div>

        <ul className="space-y-4">
          {about.facts.map((fact) => {
            const Icon = factIcons[fact.id] ?? MapPin

            return (
              <li
                key={fact.id}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-400/10 dark:text-teal-400"
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    {fact.label}
                  </p>
                  <p className="mt-1.5 text-[0.95rem] font-medium leading-6 text-slate-900 dark:text-slate-100">
                    {fact.value}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
