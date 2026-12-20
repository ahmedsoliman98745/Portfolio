import { ArrowUpRight, Info } from 'lucide-react'
import { projects, ui } from '../data.js'
import useReveal from '../hooks/useReveal.js'
import { GitHubIcon } from './BrandIcons.jsx'
import SectionLabel from './SectionLabel.jsx'

// Large project cards. Hover effects (lift, gold border, shine sweep) live in CSS.
export default function Projects() {
  const [ref, isVisible] = useReveal()

  return (
    <section id="projects" className="section section-lined" aria-labelledby="projects-title">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <header className="section-head">
            <div>
              <SectionLabel number="03">{projects.eyebrow}</SectionLabel>
              <h2 id="projects-title" className="section-title">
                {projects.title}
              </h2>
            </div>
            <p className="section-sub">{projects.subtitle}</p>
          </header>

          <div className="project-grid">
            {projects.items.map((project, index) => (
              <article key={project.id} className="project-card">
                <span className="project-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <h3 className="project-title">{project.title}</h3>

                <p className="project-description">{project.description}</p>

                {project.note && (
                  <p className="project-note">
                    <Info size={13} aria-hidden="true" />
                    <span>{project.note}</span>
                  </p>
                )}

                {/* mt-auto pushes the tags and links to the bottom so both cards line up. */}
                <div className="project-footer">
                  <ul className="project-tags" role="list">
                    {project.tags.map((tag) => (
                      <li key={tag} className="project-tag">
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="project-links">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} — ${projects.buttonLabels.github} (${ui.opensInNewTab})`}
                      className="project-link"
                    >
                      <GitHubIcon className="project-link-icon" />
                      {projects.buttonLabels.github}
                      <ArrowUpRight
                        className="project-link-arrow"
                        size={15}
                        aria-hidden="true"
                      />
                    </a>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} — ${projects.buttonLabels.liveDemo} (${ui.opensInNewTab})`}
                      className="project-link project-link-live"
                    >
                      {projects.buttonLabels.liveDemo}
                      <ArrowUpRight
                        className="project-link-arrow"
                        size={15}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
