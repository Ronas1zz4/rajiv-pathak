import { useEffect, useRef, type PointerEvent } from 'react'
import type { PortfolioItem } from '../../data/portfolio'
import { cx } from '../../lib/cx'
import { Photo } from '../ui/Photo'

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

const pad = (n: number) => String(n).padStart(2, '0')

export function Lightbox({ items, index, onChange }: LightboxProps) {
  const open = index !== null
  // Keep showing the last item while the lightbox fades out.
  const lastIndex = useRef(0)
  if (index !== null) lastIndex.current = index
  // Don't fetch any full-size photo until the lightbox is first opened.
  const everOpened = useRef(false)
  if (open) everOpened.current = true
  const current = Math.min(lastIndex.current, Math.max(items.length - 1, 0))
  const item = items[current]
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const swipeStart = useRef<number | null>(null)

  const go = (dir: number) => onChange((current + dir + items.length) % items.length)
  const goRef = useRef(go)
  goRef.current = go

  useEffect(() => {
    if (!open) return
    const unlock = lockScroll()
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus({ preventScroll: true })

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null)
      else if (e.key === 'ArrowLeft') goRef.current(-1)
      else if (e.key === 'ArrowRight') goRef.current(1)
      else if (e.key === 'Tab') {
        // Keep focus inside the dialog.
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>('button')
        if (!focusables?.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      unlock()
      previouslyFocused?.focus({ preventScroll: true })
    }
  }, [open, onChange])

  // Warm up the neighbours so arrowing through feels instant.
  useEffect(() => {
    if (!open || items.length < 2) return
    for (const d of [1, -1]) {
      const next = items[(current + d + items.length) % items.length]
      const img = new Image()
      img.decoding = 'async'
      img.src = next.full
    }
  }, [open, current, items])

  // Touch swipe left/right to navigate.
  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') swipeStart.current = e.clientX
  }
  const onPointerUp = (e: PointerEvent) => {
    if (swipeStart.current === null) return
    const dx = e.clientX - swipeStart.current
    swipeStart.current = null
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
  }

  if (!item) return null

  return (
    <div
      ref={dialogRef}
      className={cx('pf-lightbox', open && 'open')}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-label={item.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onChange(null)
      }}
    >
      <div className="pf-lb-content" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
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
          aria-label="Previous frame"
          onClick={() => go(-1)}
          tabIndex={open ? 0 : -1}
        >
          &#8249;
        </button>
        <button
          type="button"
          className="pf-lb-nav pf-lb-next"
          aria-label="Next frame"
          onClick={() => go(1)}
          tabIndex={open ? 0 : -1}
        >
          &#8250;
        </button>
        {/* Keyed so each frame crossfades in. */}
        <div
          key={item.slug}
          className="pf-lb-img"
          style={{
            background: item.color,
            aspectRatio: `${item.width} / ${item.height}`,
            width: `min(86vw, 1100px, calc(70vh * ${(item.width / item.height).toFixed(4)}))`,
          }}
        >
          {everOpened.current && (
            <Photo
              src={item.full}
              width={item.width}
              height={item.height}
              eager
              alt={`${item.title} — ${item.category}`}
            />
          )}
        </div>
        <div className="pf-lb-info">
          <div className="pf-lb-count">
            {pad(current + 1)} <span>/ {pad(items.length)}</span>
          </div>
          <div className="pf-lb-title">{item.title}</div>
          <div className="pf-lb-cat">{item.category}</div>
        </div>
      </div>
    </div>
  )
}
