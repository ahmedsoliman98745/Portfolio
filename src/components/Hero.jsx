import { ArrowRight, Download } from 'lucide-react'
import { hero, site, ui } from '../data.js'

// The h1 is split into words so each one can animate in with its own delay.
const nameWords = site.name.split(' ')

// Purely typographic, centered hero. Each word of the name animates in on load.
export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <p className="eyebrow hero-eyebrow hero-fade">{site.role}</p>

        <h1 id="hero-title" className="hero-title" aria-label={site.name}>
          {nameWords.map((word, index) => (
            <span
              key={word}
              className="hero-word"
              style={{ '--i': index }}
              aria-hidden="true"
            >
              {word}
            </span>
          ))}
        </h1>

        <p className="hero-intro hero-fade">{hero.intro}</p>

        <div className="hero-actions hero-fade">
          <a href={hero.primaryCta.href} className="btn btn-primary">
            {hero.primaryCta.label}
            <ArrowRight size={16} aria-hidden="true" />
          </a>

          <a href={hero.secondaryCta.href} className="btn btn-outline">
            {hero.secondaryCta.label}
          </a>
        </div>

        <a
          href={hero.cvCta.href}
          target="_blank"
          rel="noreferrer"
          className="hero-cv hero-fade"
        >
          <Download size={14} aria-hidden="true" />
          {hero.cvCta.label}
          <span className="sr-only">({ui.opensInNewTab})</span>
        </a>
      </div>

      {/* Decorative scroll hint: a thin gold line that grows and fades on a loop. */}
      <span className="scroll-hint" aria-hidden="true" />
    </section>
  )
}
