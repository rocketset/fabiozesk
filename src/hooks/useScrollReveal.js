import { useEffect, useRef, useState } from 'react'

/**
 * Returns [ref, isVisible].
 * Attach `ref` to the element you want to observe.
 * `isVisible` becomes true once the element enters the viewport (fires once).
 */
export default function useScrollReveal(options = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, ...options },
    )

    const el = ref.current
    if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, isVisible]
}
