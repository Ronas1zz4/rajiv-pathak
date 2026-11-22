import { useEffect, useRef } from 'react'
import type { PortfolioItem } from '../../data/portfolio'
import { cx } from '../../lib/cx'

interface LightboxProps {
  items: PortfolioItem[]
  /** Index of the open item, or null when closed. */
  index: number | null
  onChange: (index: number | null) => void
}

/** Locks page scroll without jumping, compensating for the scrollbar. */
function lockScroll() {
  const scrollY = window.scrollY
  const sbWidth = window.innerWidth - document.documentElement.clientWidth
  const s = document.body.style
  s.position = 'fixed'
  s.top = `${-scrollY}px`
  s.width = '100%'
  s.paddingRight = `${sbWidth}px`
  return () => {
    s.position = ''
    s.top = ''
    s.width = ''
    s.paddingRight = ''
    window.scrollTo(0, scrollY)
  }
}

export function Lightbox({ items, index, onChange }: LightboxProps) {
  const open = index !== null
  // Keep showing the last item while the lightbox fades out.
  const lastIndex = useRef(0)
  if (index !== null) lastIndex.current = index
  const item = items[lastIndex.current]
  const closeRef = useRef<HTMLButtonElement>(null)

  const go = (dir: number) => onChange((lastIndex.current + dir + items.length) % items.length)

  useEffect(() => {
    if (!open) return
    const unlock = lockScroll()
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus({ preventScroll: true })
    return () => {
      unlock()
      previouslyFocused?.focus({ preventScroll: true })
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null)
      else if (e.key === 'ArrowLeft') onChange((lastIndex.current - 1 + items.length) % items.length)
      else if (e.key === 'ArrowRight') onChange((lastIndex.current + 1) % items.length)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, items.length, onChange])

  return (
    <div
      className={cx('pf-lightbox', open && 'open')}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-label={item.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onChange(null)
      }}
    >
      <div className="pf-lb-content">
        <button
          type="button"
          ref={closeRef}
          className="pf-lb-close"
          aria-label="Close"
          onClick={() => onChange(null)}
          tabIndex={open ? 0 : -1}
        >
          &times;
        </button>
        <button
          type="button"
          className="pf-lb-nav pf-lb-prev"
          aria-label="Previous"
          onClick={() => go(-1)}
          tabIndex={open ? 0 : -1}
        >
          &#8249;
        </button>
        <button
          type="button"
          className="pf-lb-nav pf-lb-next"
          aria-label="Next"
          onClick={() => go(1)}
          tabIndex={open ? 0 : -1}
        >
          &#8250;
        </button>
        <div className="pf-lb-img" style={{ background: item.background }} />
        <div className="pf-lb-info">
          <div className="pf-lb-title">{item.title}</div>
          <div className="pf-lb-cat">{item.category}</div>
        </div>
      </div>
    </div>
  )
}
