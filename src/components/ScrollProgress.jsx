import { useEffect, useRef } from 'react'

// Thin gold bar at the top of the page. Instead of re-rendering React on every
// scroll event, we update one CSS variable (--scroll) and let CSS scale the bar.
export default function ScrollProgress() {
  const ref = useRef(null)

  useEffect(() => {
    const bar = ref.current
    if (!bar) return

    let frame = 0

    function update() {
      frame = 0
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0
      bar.style.setProperty('--scroll', Math.min(progress, 1).toFixed(4))
    }

    function requestUpdate() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return <div ref={ref} className="scroll-progress" aria-hidden="true" />
}
