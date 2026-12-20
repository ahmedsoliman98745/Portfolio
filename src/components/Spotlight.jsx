import { useEffect, useRef } from 'react'

// Soft gold glow that follows the mouse. It writes two CSS variables (--mx, --my)
// on every pointer move, and the gradient in index.css reads them.
// Touch input is ignored, so on phones the glow stays near the top.
export default function Spotlight() {
  const ref = useRef(null)

  useEffect(() => {
    function handlePointerMove(event) {
      if (event.pointerType === 'touch') return
      const el = ref.current
      if (!el) return

      el.style.setProperty('--mx', `${event.clientX}px`)
      el.style.setProperty('--my', `${event.clientY}px`)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [])

  return <div ref={ref} className="spotlight" aria-hidden="true" />
}
