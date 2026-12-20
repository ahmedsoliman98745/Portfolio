import { Award, GraduationCap } from 'lucide-react'
import { education } from '../data.js'
import SectionHeading from './SectionHeading.jsx'

// Maps an education item's icon name from data.js to a lucide icon.
const itemIcons = {
  graduation: GraduationCap,
  award: Award,
}

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="border-y border-slate-200/70 bg-slate-50 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="education-title"
          eyebrow={education.eyebrow}
          title={education.title}
          subtitle={education.subtitle}
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {education.items.map((item) => {
            const Icon = itemIcons[item.icon] ?? GraduationCap

            return (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-teal-300 sm:p-7 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-800"
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-400/10 dark:text-teal-400"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-400/10 dark:text-teal-300">
                    {item.year}
                  </span>
                </div>

                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-400">
                  {item.kind}
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
                  {item.title}
                </h3>
                <p className="mt-2 text-slate-600 dark:text-slate-400">
                  {item.institution}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
