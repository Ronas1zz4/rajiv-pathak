import { useCallback, useEffect, useState, type CSSProperties } from 'react'
import { portfolio, type PortfolioItem } from '../../data/portfolio'
import { useInView } from '../../hooks/useInView'
import { cx } from '../../lib/cx'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { Lightbox } from './Lightbox'

function Slide({ item, index, onOpen }: { item: PortfolioItem; index: number; onOpen: () => void }) {
  const [ref, inView] = useInView<HTMLButtonElement>({ threshold: 0.1 })
  const [visible, setVisible] = useState(false)

  // Stagger across each row of three.
  useEffect(() => {
    if (!inView) return
    const id = window.setTimeout(() => setVisible(true), (index % 3) * 90)
    return () => clearTimeout(id)
  }, [inView, index])

  return (
    <button
      type="button"
      ref={ref}
      className={cx('pf-slide', visible && 'vis')}
      style={{ '--ar': item.aspect } as CSSProperties}
      onClick={onOpen}
      aria-label={`${item.title} — ${item.category}`}
    >
      <div className="pf-img" style={{ background: item.background }} />
      <div className="pf-frame" />
      <div className="pf-fr-num">Fr. {String(index + 1).padStart(3, '0')}</div>
      <div className="pf-overlay">
        <div className="pf-name">{item.title}</div>
        <div className="pf-slide-cat">{item.category}</div>
      </div>
    </button>
  )
}

export function Portfolio() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const onChange = useCallback((i: number | null) => setOpenIndex(i), [])

  return (
    <section id="portfolio" className="bg-dark">
      <SectionHeading className="pf-header" label="Selected Work" title="Portfolio" split drawLine />
      <div className="pf-sticky">
        <Reveal className="pf-meta-row">
          <p className="pf-meta-line">
            A curated sequence spanning portraiture, landscape, film and aerial work — frames pulled from a decade
            behind the lens across Nepal and beyond.
          </p>
          <div className="pf-meta-count">{portfolio.length} Frames</div>
        </Reveal>
        <div className="pf-grid">
          {portfolio.map((item, i) => (
            <Slide key={item.title} item={item} index={i} onOpen={() => setOpenIndex(i)} />
          ))}
        </div>
      </div>
      <Lightbox items={portfolio} index={openIndex} onChange={onChange} />
    </section>
  )
}
