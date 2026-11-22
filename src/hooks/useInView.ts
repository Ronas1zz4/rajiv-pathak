import { useEffect, useRef, useState } from 'react'
import { useSiteReady } from './useSiteReady'

interface Options {
  threshold?: number
  rootMargin?: string
  /** Stop observing after the first intersection (default true). */
  once?: boolean
}

/**
 * Observes an element and reports whether it is in view.
 * Observation only starts once the intro has finished.
 */
export function useInView<T extends Element = HTMLDivElement>({
  threshold = 0.12,
  rootMargin = '0px 0px -40px 0px',
  once = true,
}: Options = {}) {
  const ref = useRef<T>(null)
  const ready = useSiteReady()
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!ready || !el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) obs.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [ready, threshold, rootMargin, once])

  return [ref, inView] as const
}
