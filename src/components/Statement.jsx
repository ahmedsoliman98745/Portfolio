import { Fragment } from 'react'
import { about } from '../data.js'
import useReveal from '../hooks/useReveal.js'

const words = about.summary.split(' ')

// Statement: the existing summary shown as one large serif sentence.
// When the paragraph enters the viewport, each word rises and sharpens in turn.
export default function Statement() {
  const [ref, isVisible] = useReveal()

  return (
    <section className="statement-section" aria-label={about.eyebrow}>
      <div className="container">
        <div className="statement-line" aria-hidden="true" />
        <p ref={ref} className={`statement ${isVisible ? 'is-visible' : ''}`}>
          {words.map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              {index > 0 && ' '}
              <span className="statement-word" style={{ '--i': index }}>
                {word}
              </span>
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  )
}
