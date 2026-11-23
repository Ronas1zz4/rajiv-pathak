import { useEffect, useState } from 'react'
import type { NavSection } from '../data/content'

/** Sections without their own nav link highlight the closest related one. */
const SECTION_TO_NAV: Record<string, NavSection | null> = {
  hero: null,
  about: 'about',
  portfolio: 'portfolio',
  showreel: 'portfolio',
  services: 'services',
  craft: 'services',
  experience: 'experience',
  testimonials: 'experience',
  contact: 'contact',
}

/** Scroll-spy: the nav section whose page section crosses the middle of the viewport. */
export function useActiveSection() {
  const [active, setActive] = useState<NavSection | null>(null)

  useEffect(() => {
    const els = Object.keys(SECTION_TO_NAV)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(SECTION_TO_NAV[e.target.id] ?? null)
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return active
}
