import { useEffect, useRef, useState } from 'react'
import { createTimeline, type Timeline } from '../../lib/timeline'
import { cx } from '../../lib/cx'

/**
 * In the original page the idle / anticipation / recoil keyframes were always
 * cancelled by an inline `animation: none`, so after the entrance hop the camera
 * held still. That look is kept here; set this to true to let them play.
 */
const PLAY_CAMERA_MOTION = false

type Motion = 'hop' | 'idle' | 'antic' | 'recoil'
const MOTIONS: Motion[] = ['hop', 'idle', 'antic', 'recoil']

interface CameraCharacterProps {
  visible: boolean
  onEnter: () => void
}

export function CameraCharacter({ visible, onEnter }: CameraCharacterProps) {
  const charRef = useRef<HTMLDivElement>(null)
  const pupilRef = useRef<HTMLDivElement>(null)
  const lensFlashRef = useRef<HTMLDivElement>(null)
  const flashRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<Timeline | null>(null)
  const clickableRef = useRef(false)
  const [greeting, setGreeting] = useState(false)
  const [hintPulse, setHintPulse] = useState(false)

  /** Locks the camera in its resting pose and restarts it on a new motion. */
  const play = (motion: Motion) => {
    const el = charRef.current
    if (!el) return
    el.style.transform = 'scale(1) translateZ(0)'
    el.style.opacity = '1'
    el.classList.remove(...MOTIONS)
    el.style.animation = 'none'
    void el.offsetWidth
    if (PLAY_CAMERA_MOTION) el.style.animation = ''
    el.classList.add(motion)
  }

  const setPupil = (transform: string, transition?: string) => {
    const p = pupilRef.current
    if (!p) return
    p.style.transform = transform
    if (transition) p.style.transition = transition
  }

  const fireFlash = (tl: Timeline) => {
    for (const el of [lensFlashRef.current, flashRef.current]) {
      if (!el) continue
      el.classList.remove('fire')
      void el.offsetWidth
      el.classList.add('fire')
    }
    tl.at(750, () => {
      lensFlashRef.current?.classList.remove('fire')
      flashRef.current?.classList.remove('fire')
    })
  }

  useEffect(() => {
    if (!visible) return
    const tl = createTimeline()
    timelineRef.current = tl

    tl.at(80, () => charRef.current?.classList.add('hop'))
    const looks: [number, string][] = [
      [2750, 'translate(6px,-4px)'],
      [3150, 'translate(-5px,3px)'],
      [3450, 'translate(3px,4px)'],
      [3700, 'translate(0,0)'],
    ]
    looks.forEach(([t, tr]) => tl.at(t, () => setPupil(tr)))
    tl.at(3900, () => play('antic'))
    tl.at(4200, () => {
      play('recoil')
      setPupil('scale(1.9)', 'transform .08s')
      fireFlash(tl)
      tl.at(600, () => setPupil('scale(1)', 'transform .5s cubic-bezier(.34,1.56,.64,1)'))
    })
    tl.at(4550, () => {
      setGreeting(true)
      tl.at(700, () => setHintPulse(true))
    })
    tl.at(4650, () => {
      play('idle')
      charRef.current?.classList.add('clickable')
      clickableRef.current = true
    })

    return () => {
      tl.cancel()
      timelineRef.current = null
    }
  }, [visible])

  const handleClick = () => {
    const tl = timelineRef.current
    if (!clickableRef.current || !tl) return
    clickableRef.current = false
    play('antic')
    tl.at(280, () => {
      play('recoil')
      setPupil('scale(2)', 'transform .08s')
      fireFlash(tl)
      tl.at(350, onEnter)
    })
  }

  return (
    <div className={cx('sk-screen', visible && 'show')}>
      <div className="flash-overlay" ref={flashRef} />
      <div
        role="button"
        tabIndex={0}
        className="cam-char"
        ref={charRef}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            handleClick()
          }
        }}
        aria-label="Enter the site"
      >
        <div className="cam-upper">
          <div className="cam-body">
            <div className="cam-topbar">
              <div className="cam-vf" />
              <span className="cam-brand">RP</span>
              <div className="cam-mode-dial" />
            </div>
            <div className="cam-lens-assy">
              <div className="lr1">
                <div className="lr2">
                  <div className="lr3">
                    <div className="lens-flash-ov" ref={lensFlashRef} />
                    <div className="lens-flare" />
                    <div className="lens-shine" />
                    <div className="lens-shine2" />
                    <div className="lens-pupil" ref={pupilRef} />
                  </div>
                </div>
              </div>
              <div className="lens-label">35mm f/1.4</div>
            </div>
            <div className="cam-controls">
              <div className="cam-shutter" />
              <div className="cam-btn" />
              <div className="cam-btn red" />
            </div>
            <div className="cam-grip">
              <div className="grip-ribs">
                <div className="grip-rib" />
                <div className="grip-rib" />
                <div className="grip-rib" />
                <div className="grip-rib" />
              </div>
            </div>
            <div className="strap-lug sl" />
            <div className="strap-lug sr" />
            <div className="cam-btm">
              <div className="cam-socket" />
            </div>
          </div>
        </div>
      </div>
      <div className="hello-wrap">
        <div className={cx('hello-line', greeting && 'up')}>
          Hello! It's <span>Rajiv</span>
        </div>
        <div className={cx('hello-sub', greeting && 'up')}>Cinematographer · Photographer · Editor</div>
      </div>
      <div className={cx('click-hint', greeting && 'up', hintPulse && 'pulse')}>Click the camera to enter</div>
    </div>
  )
}
