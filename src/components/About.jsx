import { about } from '../data.js'
import useReveal from '../hooks/useReveal.js'
import SectionLabel from './SectionLabel.jsx'

// Two columns on desktop: numbered label and title on one side, facts on the other.
export default function About() {
  const [ref, isVisible] = useReveal()

  return (
    <section id="about" className="section section-lined" aria-labelledby="about-title">
      <div className="container">
        <div ref={ref} className={`reveal about-grid ${isVisible ? 'is-visible' : ''}`}>
          <div className="about-head">
            <SectionLabel number="01">{about.eyebrow}</SectionLabel>
            <h2 id="about-title" className="section-title">
              {about.title}
            </h2>
          </div>

          <dl className="about-facts">
            {about.facts.map((fact) => (
              <div key={fact.id} className="about-fact">
                <dt className="eyebrow">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
