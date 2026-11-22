export const NAVIGATE_EVENT = 'rp:navigate'

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/** Smoothly scrolls to a section by id (900ms ease-in-out). */
export function scrollToSection(id: string, duration = 900) {
  const el = document.getElementById(id)
  if (!el) return
  const start = window.scrollY
  const end = el.getBoundingClientRect().top + window.scrollY
  const t0 = performance.now()
  const step = (now: number) => {
    const p = Math.min((now - t0) / duration, 1)
    window.scrollTo(0, start + (end - start) * easeInOutCubic(p))
    if (p < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
  window.dispatchEvent(new Event(NAVIGATE_EVENT))
}

let lastY = typeof window === 'undefined' ? 0 : window.scrollY
let direction: 'up' | 'down' = 'down'
if (typeof window !== 'undefined') {
  window.addEventListener(
    'scroll',
    () => {
      direction = window.scrollY > lastY ? 'down' : 'up'
      lastY = window.scrollY
    },
    { passive: true },
  )
}

/** Direction of the most recent scroll movement. */
export const getScrollDirection = () => direction
