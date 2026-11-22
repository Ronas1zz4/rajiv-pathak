import { useEffect, useRef, useState } from 'react'
import { createTimeline } from '../../lib/timeline'
import { cx } from '../../lib/cx'

interface CinemaTransitionProps {
  /** Called once the screen is covered, so the loader can be removed. */
  onCovered: () => void
  /** Called when the transition has fully faded out. */
  onDone: () => void
}

/** Flash → letterbox → title card → fade, played between the intro and the site. */
export function CinemaTransition({ onCovered, onDone }: CinemaTransitionProps) {
  const [flash, setFlash] = useState(false)
  const [bars, setBars] = useState(false)
  const [title, setTitle] = useState(false)
  const [fade, setFade] = useState(false)
  const callbacks = useRef({ onCovered, onDone })
  callbacks.current = { onCovered, onDone }

  useEffect(() => {
    const tl = createTimeline()
    tl.frame(() => setFlash(true))
    tl.at(350, () => {
      setFlash(false)
      setBars(true)
      callbacks.current.onCovered()
    })
    tl.at(900, () => setTitle(true))
    tl.at(1750, () => setTitle(false))
    tl.at(2050, () => setBars(false))
    tl.at(2600, () => setFade(true))
    tl.at(3600, () => callbacks.current.onDone())
    return () => tl.cancel()
  }, [])

  return (
    <div className={cx('cinema-wrap', fade && 'fade')} aria-hidden="true">
      <div className={cx('ct-flash', flash && 'on')} />
      <div className={cx('lb lb-top', bars && 'in')} />
      <div className={cx('lb lb-bot', bars && 'in')} />
      <div className="ct-grain" />
      <div className={cx('ct-title', title && 'show')}>
        <h2>Rajiv Pathak</h2>
        <div className="ct-line" />
        <p>Cinematographer &nbsp;·&nbsp; Photographer &nbsp;·&nbsp; Editor</p>
      </div>
    </div>
  )
}
