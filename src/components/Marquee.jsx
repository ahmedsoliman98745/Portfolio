import { skills } from '../data.js'

// The belt repeats every skill from data.js. Items are shown exactly as written there.
const pills = skills.groups.flatMap((group) => group.items)

function PillGroup({ hidden = false }) {
  return (
    <ul className="marquee-group" role="list" aria-hidden={hidden || undefined}>
      {pills.map((name, index) => (
        <li key={`${name}-${index}`} className="marquee-pill">
          {name}
        </li>
      ))}
    </ul>
  )
}

// Slow, seamless pill belt under the hero. The track holds two identical lists,
// so when it has moved by exactly 50% the second list is back where the first began.
export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-viewport">
        <div className="marquee-track">
          <PillGroup />
          <PillGroup hidden />
        </div>
      </div>
    </div>
  )
}
