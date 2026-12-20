import { skills } from '../data.js'
import useReveal from '../hooks/useReveal.js'
import SectionLabel from './SectionLabel.jsx'

// Skill groups as editorial rows: gold group name on the left, items on the right,
// separated by hairlines instead of coloured chips.
export default function Skills() {
  const [ref, isVisible] = useReveal()

  return (
    <section id="skills" className="section section-lined" aria-labelledby="skills-title">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <header className="section-head">
            <div>
              <SectionLabel number="02">{skills.eyebrow}</SectionLabel>
              <h2 id="skills-title" className="section-title">
                {skills.title}
              </h2>
            </div>
            <p className="section-sub">{skills.subtitle}</p>
          </header>

          <div className="skill-list">
            {skills.groups.map((group) => (
              <div key={group.id} className="skill-row">
                <h3 className="eyebrow skill-group-title">{group.title}</h3>
                <ul className="skill-items" role="list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
