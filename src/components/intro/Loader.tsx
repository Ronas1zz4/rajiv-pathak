import { useEffect, useRef, useState } from 'react'
import { createTimeline } from '../../lib/timeline'
import { cx } from '../../lib/cx'
import { CameraCharacter } from './CameraCharacter'

const CIRCUMFERENCE = 603
const COUNT_DURATION = 3200
const LABELS = [
  'Preparing your experience',
  'Loading frames...',
  'Developing negatives...',
  'Setting the scene...',
  'Color grading...',
  'Final cut...',
  'Lights, camera, action!',
]

/** Fast start, slow crawl through the 90s, quick finish. */
const progressCurve = (p: number) => {
  if (p < 0.7) return (p / 0.7) * 0.88
  if (p < 0.92) return 0.88 + ((p - 0.7) / 0.22) * 0.08
  return 0.96 + ((p - 0.92) / 0.08) * 0.04
}

const TICKS = Array.from({ length: 60 }, (_, i) => {
  const a = (i / 60) * Math.PI * 2 - Math.PI / 2
  const major = i % 5 === 0
  const inner = major ? 88 : 92
  return {
    x1: 110 + inner * Math.cos(a),
    y1: 110 + inner * Math.sin(a),
    x2: 110 + 96 * Math.cos(a),
    y2: 110 + 96 * Math.sin(a),
    w: major ? 1.5 : 0.6,
  }
})

type Phase = 'counting' | 'leaving' | 'camera'

interface LoaderProps {
  hidden: boolean
  onEnter: () => void
}

export function Loader({ hidden, onEnter }: LoaderProps) {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<Phase>('counting')
  const [showCamera, setShowCamera] = useState(false)
  const onEnterRef = useRef(onEnter)
  onEnterRef.current = onEnter

  useEffect(() => {
    const tl = createTimeline()
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - t0) / COUNT_DURATION, 1)
      setProgress(Math.floor(progressCurve(p) * 100))
      if (p < 1) return tl.frame(tick)
      setProgress(100)
      tl.at(500, () => {
        setPhase('leaving')
        tl.at(420, () => {
          setPhase('camera')
          tl.nextPaint(() => setShowCamera(true))
        })
      })
    }
    tl.frame(tick)
    return () => tl.cancel()
  }, [])

  if (hidden) return null

  const label = LABELS[Math.min(Math.floor(progress / 15), LABELS.length - 1)]

  return (
    <div className="loader">
      <div className="lf lf-tl" />
      <div className="lf lf-tr" />
      <div className="lf lf-bl" />
      <div className="lf lf-br" />

      {phase !== 'camera' && (
        <div
          className={cx('load-main', phase === 'leaving' && 'hide')}
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="ring-wrap">
            <svg className="ring-svg" viewBox="0 0 220 220" aria-hidden="true">
              <defs>
                <linearGradient id="rg" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#c9a84c" />
                  <stop offset="100%" stopColor="#e8c96d" />
                </linearGradient>
              </defs>
              <circle className="ring-track" cx="110" cy="110" r="96" />
              <g stroke="#2a2a2a">
                {TICKS.map((t, i) => (
                  <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} strokeWidth={t.w} />
                ))}
              </g>
              <circle
                className="ring-prog"
                cx="110"
                cy="110"
                r="96"
                strokeDasharray={CIRCUMFERENCE}
                style={{ strokeDashoffset: CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE }}
              />
            </svg>
            <div className="ring-center">
              <span className="count-num">{progress}</span>
              <span className="count-pct">%</span>
            </div>
          </div>
          <div className="load-label">{label}</div>
          <div className="load-bar-wrap">
            <div className="load-bar" style={{ width: `${progress}%` }} />
          </div>
          <div className="film-strip">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className={cx('fs-hole', progress >= (i + 1) * 20 && 'lit')} />
            ))}
          </div>
        </div>
      )}

      {phase === 'camera' && <CameraCharacter visible={showCamera} onEnter={() => onEnterRef.current()} />}
    </div>
  )
}
