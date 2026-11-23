import { useEffect } from 'react'

/** Blocks that rise into place as they scroll into view. The hero is left alone — it has its own entrance. */
const SELECTOR = [
  'main > section:not(#hero) header',
  '.print',
  '.tally li',
  '#about p',
  '.marquee',
  '.cs-cell',
  '.reel-wrap',
  '.svc',
  '.skill-card',
  '#experience li',
  '.note',
  '#contact h2',
  '#contact form > *',
].join(',')

const EASE = 'cubic-bezier(.16,1,.3,1)'

/**
 * One IntersectionObserver for the whole page. Elements are hidden (.rv-wait)
 * until they enter the viewport, then play a short rise-and-fade via the Web
 * Animations API, staggered when several arrive together. The animation leaves
 * nothing behind, so it never fights an element's own transforms or hovers.
 * New elements (another sheet of work, a filter change) are picked up too.
 */
export function useScrollReveal() {
  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined' ||
      !('animate' in Element.prototype)
    )
      return

    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            const el = e.target as HTMLElement
            io.unobserve(el)
            el.animate([{ opacity: 0, translate: '0 36px' }, { opacity: 1, translate: '0 0' }], {
              duration: 900,
              delay: Math.min(i, 6) * 90,
              easing: EASE,
              fill: 'backwards',
            })
            el.classList.remove('rv-wait')
          })
      },
      { rootMargin: '0px 0px -6% 0px' },
    )

    const seen = new WeakSet<Element>()
    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (seen.has(el)) return
        seen.add(el)
        el.classList.add('rv-wait')
        io.observe(el)
      })
    }
    scan()

    let queued = 0
    const mo = new MutationObserver(() => {
      if (!queued) queued = requestAnimationFrame(() => ((queued = 0), scan()))
    })
    const main = document.querySelector('main')
    if (main) mo.observe(main, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
      cancelAnimationFrame(queued)
      document.querySelectorAll('.rv-wait').forEach((el) => el.classList.remove('rv-wait'))
    }
  }, [])
}
