import { Atom, Check, CodeXml, Palette, ShieldCheck, Wrench } from 'lucide-react'
import { skills } from '../data.js'
import SectionHeading from './SectionHeading.jsx'

// Maps a skill group's id from data.js to its icon.
const groupIcons = {
  core: CodeXml,
  react: Atom,
  styling: Palette,
  'state-auth': ShieldCheck,
  tools: Wrench,
}

export default function Skills() {
  const lastIndex = skills.groups.length - 1

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="border-y border-slate-200/70 bg-slate-50 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="skills-title"
          eyebrow={skills.eyebrow}
          title={skills.title}
          subtitle={skills.subtitle}
        />

        {/* A 6-column grid on desktop: the first 3 cards span 2 columns,
            the last 2 span 3 columns. On tablet the last card spans both columns. */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {skills.groups.map((group, index) => {
            const Icon = groupIcons[group.id] ?? CodeXml
            const spanClasses = `${
              index === lastIndex ? 'sm:col-span-2' : ''
            } ${index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}`

            return (
              <article
                key={group.id}
                className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-teal-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-800 ${spanClasses}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-400/10 dark:text-teal-400"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                    {group.title}
                  </h3>
                </div>

                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[0.95rem] leading-6 text-slate-600 dark:text-slate-300"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
