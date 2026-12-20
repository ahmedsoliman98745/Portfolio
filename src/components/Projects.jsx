import { CodeXml, ExternalLink, Headphones, Info, ShoppingBag } from 'lucide-react'
import { projects, ui } from '../data.js'
import { GitHubIcon } from './BrandIcons.jsx'
import SectionHeading from './SectionHeading.jsx'

// Maps a project's icon name from data.js to a lucide icon.
const projectIcons = {
  headphones: Headphones,
  'shopping-bag': ShoppingBag,
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="projects-title"
          eyebrow={projects.eyebrow}
          title={projects.title}
          subtitle={projects.subtitle}
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.items.map((project, index) => {
            const Icon = projectIcons[project.icon] ?? CodeXml

            return (
              <article
                key={project.id}
                className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:border-teal-300 hover:shadow-lg hover:shadow-slate-200/70 sm:p-8 motion-safe:hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-800 dark:hover:shadow-black/20"
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-400/10 dark:text-teal-400"
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-sm font-medium text-slate-500 dark:text-slate-400"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                  {project.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-400">
                  {project.description}
                </p>

                {project.note && (
                  <p className="mt-4 flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm leading-6 text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                    <Info
                      className="mt-1 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400"
                      aria-hidden="true"
                    />
                    <span>{project.note}</span>
                  </p>
                )}

                {/* mt-auto keeps the tags and buttons aligned at the bottom of both cards. */}
                <div className="mt-auto pt-6">
                  <ul className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row dark:border-slate-800">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} — ${projects.buttonLabels.github} (${ui.opensInNewTab})`}
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 sm:w-auto sm:flex-1 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
                    >
                      <GitHubIcon className="h-[18px] w-[18px]" />
                      {projects.buttonLabels.github}
                    </a>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} — ${projects.buttonLabels.liveDemo} (${ui.opensInNewTab})`}
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 sm:w-auto sm:flex-1 dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300"
                    >
                      <ExternalLink className="h-[18px] w-[18px]" aria-hidden="true" />
                      {projects.buttonLabels.liveDemo}
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
