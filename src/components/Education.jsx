import { education } from '../data.js'
import useReveal from '../hooks/useReveal.js'
import SectionLabel from './SectionLabel.jsx'

// Minimal hairline rows with serif index numbers, matching the project cards.
export default function Education() {
  const [ref, isVisible] = useReveal()

  return (
    <section
      id="education"
      className="section section-lined"
      aria-labelledby="education-title"
    >
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <header className="section-head">
            <div>
              <SectionLabel number="04">{education.eyebrow}</SectionLabel>
              <h2 id="education-title" className="section-title">
                {education.title}
              </h2>
            </div>
            <p className="section-sub">{education.subtitle}</p>
          </header>

          <div className="edu-list">
            {education.items.map((item, index) => (
              <article key={item.id} className="edu-item">
                <span className="edu-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="edu-body">
                  <p className="eyebrow">{item.kind}</p>
                  <h3 className="edu-title">{item.title}</h3>
                  <p className="edu-institution">{item.institution}</p>
                </div>

                <span className="edu-year">{item.year}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
