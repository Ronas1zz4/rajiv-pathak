import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { portfolio, portfolioFilters, type PortfolioItem, type PortfolioKind } from '../../data/portfolio'
import { Grease } from '../ui/Grease'
import { Photo } from '../ui/Photo'
import { SectionTitle } from '../ui/SectionTitle'
import { Lightbox } from './Lightbox'

type Filter = PortfolioKind | 'all'

/**
 * Frames per sheet — two strips on a wide screen. More are added a sheet at a
 * time, so the first visit only fetches a handful of small thumbnails.
 */
const PAGE = 8
/** Sheets load by themselves as you scroll, up to this many frames; then a button takes over so the page can end. */
const AUTO_MAX = 24

const counts = portfolio.reduce<Record<string, number>>((acc, item) => {
  acc[item.kind] = (acc[item.kind] ?? 0) + 1
  return acc
}, {})

/**
 * On phones the sheet is a sideways strip. Touch swiping is native; this adds
 * press-and-drag for a mouse (or a desktop browser in phone view), and keeps a
 * drag from also opening the frame under the pointer.
 */
function useDragScroll(ref: RefObject<HTMLUListElement | null>, remountKey: unknown) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let startX = 0
    let startLeft = 0
    let id: number | null = null
    let moved = false

    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || el.scrollWidth <= el.clientWidth) return
      id = e.pointerId
      startX = e.clientX
      startLeft = el.scrollLeft
      moved = false
    }
    const move = (e: PointerEvent) => {
      if (e.pointerId !== id) return
      const dx = e.clientX - startX
      if (!moved && Math.abs(dx) > 5) {
        moved = true
        el.classList.add('is-dragging')
        el.setPointerCapture(e.pointerId)
      }
      if (moved) el.scrollLeft = startLeft - dx
    }
    const up = (e: PointerEvent) => {
      if (e.pointerId !== id) return
      id = null
      if (!moved) return
      el.classList.remove('is-dragging')
      // Let snap settle on the nearest frame.
      const cell = el.querySelector<HTMLElement>('.cs-cell')
      if (cell) {
        const step = cell.offsetWidth + 10
        el.scrollTo({ left: Math.round(el.scrollLeft / step) * step, behavior: 'smooth' })
      }
    }
    const click = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault()
        e.stopPropagation()
        moved = false
      }
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('click', click, true)
    return () => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      el.removeEventListener('click', click, true)
    }
  }, [ref, remountKey])
}

interface FrameProps {
  item: PortfolioItem
  frame: number
  onOpen: () => void
}

function Frame({ item, frame, onOpen }: FrameProps) {
  const n = String(frame).padStart(2, '0')
  return (
    <li className="cs-cell">
      <div className="cs-strip">
        <span className="edge-print" aria-hidden="true">
          <span>{n}</span>
          <span>{n}A</span>
        </span>
        <button type="button" className="cs-frame" onClick={onOpen} aria-label={`Open ${item.title}, ${item.category}`}>
          <span className="img" style={{ background: item.color }}>
            <Photo
              src={item.thumb}
              srcSet={`${item.thumb} 400w, ${item.thumb2x} 720w`}
              sizes="(width < 40rem) 80vw, (width < 56rem) 45vw, (width < 75rem) 30vw, 330px"
              width={400}
              height={400}
              alt=""
            />
          </span>
          {/* Circled in grease pencil on hover/focus only (see .cs-frame:hover .grease in CSS) */}
          <Grease shape="circle" on={false} />
        </button>
      </div>
      <div className="cs-caption">
        <div className="font-display text-[19px] leading-[1.25] font-medium text-strong">{item.title}</div>
        <div className="mt-0.5 text-[14px] text-muted">{item.category}</div>
      </div>
    </li>
  )
}

/** Work — laid out as a contact sheet: film strips of frames, marked up in grease pencil. */
export function Portfolio() {
  const [filter, setFilter] = useState<Filter>('all')
  const [visible, setVisible] = useState(PAGE)
  const [autoUntil, setAutoUntil] = useState(AUTO_MAX)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const onChange = useCallback((i: number | null) => setOpenIndex(i), [])

  const items = useMemo(
    () =>
      portfolio
        .map((item, i) => ({ item, frame: i + 1 }))
        .filter(({ item }) => filter === 'all' || item.kind === filter),
    [filter],
  )
  const stripRef = useRef<HTMLUListElement>(null)
  useDragScroll(stripRef, filter)
  const nudge = (dir: 1 | -1) => {
    const el = stripRef.current
    const cell = el?.querySelector<HTMLElement>('.cs-cell')
    if (el && cell) el.scrollBy({ left: dir * (cell.offsetWidth + 10), behavior: 'smooth' })
  }
  const lightboxItems = useMemo(() => items.map((x) => x.item), [items])
  const shown = items.slice(0, visible)
  const remaining = items.length - shown.length

  // Infinite scroll: when the last frame on the sheet nears the screen (or
  // swipes into view on the phone strip), lay down the next sheet.
  useEffect(() => {
    const last = stripRef.current?.lastElementChild
    if (!last || remaining <= 0 || visible >= autoUntil) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible((v) => v + PAGE)
      },
      { rootMargin: '200px' },
    )
    io.observe(last)
    return () => io.disconnect()
  }, [visible, remaining, autoUntil, filter])

  return (
    <section id="portfolio" className="table-section">
      <div className="paper theme-light mx-auto max-w-[1440px] p-[clamp(18px,3vw,48px)]">
        <SectionTitle title="Selected work" nepali="काम" className="mb-0">
          {portfolio.length} frames — launches and events, portraits, brand campaigns, product, weddings and the street.
          Open any frame to see it large.
        </SectionTitle>

        <div className="mt-8 mb-7 flex flex-wrap items-center gap-x-6 gap-y-2" role="group" aria-label="Filter frames">
          <span className="text-[15px] text-muted">Show</span>
          {portfolioFilters
            .filter((f) => f.kind === 'all' || counts[f.kind])
            .map((f) => {
              const active = filter === f.kind
              return (
                <button
                  key={f.kind}
                  type="button"
                  className="filter-btn"
                  aria-pressed={active}
                  onClick={() => {
                    setFilter(f.kind)
                    setVisible(PAGE)
                    setAutoUntil(AUTO_MAX)
                  }}
                >
                  {f.label}
                  <span className="ml-1 text-[12px] text-muted">
                    {f.kind === 'all' ? portfolio.length : counts[f.kind]}
                  </span>
                  <Grease shape="underline" on={active} />
                </button>
              )
            })}
        </div>

        <div className="cs-swipe">
          <p className="hand text-[22px] text-olive" aria-hidden="true">
            swipe the strip
          </p>
          <div className="flex gap-2">
            <button type="button" className="cs-arrow" onClick={() => nudge(-1)} aria-label="Previous frames">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button type="button" className="cs-arrow" onClick={() => nudge(1)} aria-label="Next frames">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        <div className="contact-sheet theme-dark">
          <ul ref={stripRef} className="cs-grid" key={filter}>
            {shown.map(({ item, frame }, i) => (
              <Frame key={item.slug} item={item} frame={frame} onOpen={() => setOpenIndex(i)} />
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <p className="hand text-[24px] text-olive" aria-live="polite">
            {items.length} {items.length === 1 ? 'frame' : 'frames'}
            {remaining > 0 ? `, ${shown.length} on this sheet` : ''}
          </p>
          {remaining > 0 && (
            <button type="button" className="svc-cta" onClick={() => {
                setVisible((v) => v + PAGE)
                setAutoUntil(Infinity)
              }}>
              Show {Math.min(PAGE, remaining)} more
            </button>
          )}
        </div>
      </div>
      <Lightbox items={lightboxItems} index={openIndex} onChange={onChange} />
    </section>
  )
}
