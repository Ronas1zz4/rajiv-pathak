export const NAVIGATE_EVENT = 'rp:navigate'

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

let activeScroll = 0

/**
 * Smoothly scrolls to a section by id. Duration scales with distance, and the
 * animation yields as soon as the user scrolls themselves (wheel/touch/keys).
 */
export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  window.dispatchEvent(new Event(NAVIGATE_EVENT))

  // Sections below the fold are laid out lazily (content-visibility), so their
  // height is an estimate until rendered: the target is re-measured each frame.
  const target = () => el.getBoundingClientRect().top + window.scrollY
  const start = window.scrollY
  const end = target()
  const distance = Math.abs(end - start)
  cancelAnimationFrame(activeScroll)

  if (distance < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, end)
    return
  }

  const duration = Math.min(1200, Math.max(550, distance * 0.35))
  const t0 = performance.now()
  const interrupt = () => {
    cancelAnimationFrame(activeScroll)
    cleanup()
  }
  const cleanup = () => {
    window.removeEventListener('wheel', interrupt)
    window.removeEventListener('touchstart', interrupt)
    window.removeEventListener('keydown', interrupt)
  }
  window.addEventListener('wheel', interrupt, { passive: true })
  window.addEventListener('touchstart', interrupt, { passive: true })
  window.addEventListener('keydown', interrupt)

  const step = (now: number) => {
    const p = Math.min((now - t0) / duration, 1)
    window.scrollTo(0, start + (target() - start) * easeInOutCubic(p))
    if (p < 1) activeScroll = requestAnimationFrame(step)
    else cleanup()
  }
  activeScroll = requestAnimationFrame(step)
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

export const ENQUIRE_EVENT = 'rp:enquire'

/** Jump to the contact form with a project type pre-selected. */
export function enquire(projectType: string) {
  window.dispatchEvent(new CustomEvent<string>(ENQUIRE_EVENT, { detail: projectType }))
  scrollToSection('contact')
}
