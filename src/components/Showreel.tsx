import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { useInView } from '../hooks/useInView'
import { cx } from '../lib/cx'
import { SectionHeading } from './ui/SectionHeading'

const CELLS = 24
const CELL_W = 110
const HOLE_W = 22
const HOLE_GAP = 16
const HOLE_H = 15
const STRIP_W = CELLS * CELL_W

/** One unit of the 35mm strip scrolling behind the section (rendered twice for a seamless loop). */
function FilmStripUnit() {
  const holes = Array.from({ length: CELLS * 2 }, (_, i) => i * (HOLE_W + HOLE_GAP) + 8)
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={STRIP_W}
      height="180"
      viewBox={`0 0 ${STRIP_W} 180`}
      className="shrink-0"
    >
      {holes.map((x) => (
        <rect
          key={`t${x}`}
          x={x}
          y="6"
          width={HOLE_W}
          height={HOLE_H}
          rx="2.5"
          fill="rgba(0,0,0,.7)"
          stroke="rgba(255,255,255,.22)"
          strokeWidth=".8"
        />
      ))}
      {Array.from({ length: CELLS }, (_, i) => (
        <g key={i}>
          <rect
            x={i * CELL_W}
            y="32"
            width={CELL_W - 1}
            height="116"
            fill={i % 2 === 0 ? 'rgba(255,255,255,.025)' : 'rgba(255,255,255,.015)'}
            stroke="rgba(255,255,255,.07)"
            strokeWidth=".5"
          />
          <rect
            x={i * CELL_W + 6}
            y="38"
            width={CELL_W - 13}
            height="104"
            rx="1"
            fill={i % 3 === 0 ? 'rgba(201,168,76,.04)' : 'rgba(255,255,255,.01)'}
          />
        </g>
      ))}
      {holes.map((x) => (
        <rect
          key={`b${x}`}
          x={x}
          y="159"
          width={HOLE_W}
          height={HOLE_H}
          rx="2.5"
          fill="rgba(0,0,0,.7)"
          stroke="rgba(255,255,255,.22)"
          strokeWidth=".8"
        />
      ))}
      <line x1="0" y1="0" x2={STRIP_W} y2="0" stroke="rgba(255,255,255,.12)" strokeWidth="1" />
      <line x1="0" y1="180" x2={STRIP_W} y2="180" stroke="rgba(255,255,255,.12)" strokeWidth="1" />
      <line x1="0" y1="30" x2={STRIP_W} y2="30" stroke="rgba(255,255,255,.06)" strokeWidth=".5" />
      <line x1="0" y1="150" x2={STRIP_W} y2="150" stroke="rgba(255,255,255,.06)" strokeWidth=".5" />
    </svg>
  )
}

function Sprockets({ side, count }: { side: 'left' | 'right'; count: number }) {
  return (
    <div className={cx('reel-sprockets', side)} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="sprocket" />
      ))}
    </div>
  )
}

export function Showreel() {
  const [wrapRef, inView] = useInView<HTMLDivElement>()
  const frameRef = useRef<HTMLDivElement>(null)
  const [sprocketCount, setSprocketCount] = useState(18)
  const [fullscreen, setFullscreen] = useState(false)

  // One sprocket hole per ~38px of frame height.
  useLayoutEffect(() => {
    const el = frameRef.current
    if (!el) return
    const measure = () => setSprocketCount(Math.ceil(el.offsetHeight / 38) || 18)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === frameRef.current)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) frameRef.current?.requestFullscreen().catch(() => {})
    else document.exitFullscreen()
  }

  return (
    <section id="showreel">
      <div className="reel-bg" aria-hidden="true">
        <div className="film-strip-bg" style={{ '--strip-w': `${STRIP_W}px` } as CSSProperties}>
          <FilmStripUnit />
          <FilmStripUnit />
        </div>
      </div>

      <div className="relative z-1">
        <SectionHeading className="showreel-head" label="Demo Reel" title="Watch the Showreel" split noDivider center />

        {/* Observed via an unclipped wrapper: the reel starts fully clipped. */}
        <div ref={wrapRef}>
          <div className={cx('reel-wrap', inView && 'go')}>
            <div ref={frameRef} className={cx('reel-frame-outer', fullscreen && 'is-fs')}>
              <Sprockets side="left" count={sprocketCount} />
              <Sprockets side="right" count={sprocketCount} />
              <div className="reel-box">
                <div className="reel-grain" />
                <div className="reel-vignette" />
                <button
                  type="button"
                  className="reel-fs-btn"
                  title={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                  aria-label={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleFullscreen()
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  >
                    <path
                      d={
                        fullscreen ? 'M6 1H1v5M10 6V1h5M10 15h5v-5M1 10v5h5' : 'M1 6V1h5M10 1h5v5M15 10v5h-5M6 15H1v-5'
                      }
                    />
                  </svg>
                </button>
                <div className="play-rings">
                  <div className="p-ring" />
                  <div className="p-ring" />
                  <div className="p-ring" />
                  <div className="play-core">▶</div>
                </div>
                <div className="reel-label">Rajiv Pathak — 2024 Showreel</div>
                <div className="reel-tc">TC 00:00:00:00</div>
                <div className="reel-duration">04:32 · 4K</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
