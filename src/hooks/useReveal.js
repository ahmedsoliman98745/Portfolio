import { useEffect, useRef, useState } from 'react'

// Reveals an element once it scrolls into view.
// Returns [ref, isVisible]; attach the ref and add the "is-visible" class.
export default function useReveal() {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setIsVisible(true)
        observer.disconnect() // Reveal only once.
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return [ref, isVisible]
}
