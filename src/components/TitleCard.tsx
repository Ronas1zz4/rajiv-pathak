import { useEffect, useRef, useState } from 'react'
import { cx } from '../lib/cx'
import { LogoMark } from './ui/Logo'

interface TitleCardProps {
  /** Called when the card starts lifting (the page underneath becomes visible). */
  onReveal: () => void
  /** Called once the card has fully faded out and can be unmounted. */
  onDone: () => void
}

const FADE_MS = 700
/** Never hold the card longer than this waiting for web fonts. */
const FONT_WAIT_MS = 1200

/**
 * Resolves once the site's fonts are
 * ready (Playfair Display, DM Sans, and Kalam incl. Devanagari), so the card never flashes a fallback typeface. The Google Fonts
 * stylesheet loads asynchronously, so first wait for it, then for the faces.
 */
function siteFontsReady(): Promise<void> {
  const sheetLoaded = new Promise<void>((resolve) => {
    const check = () => {
      const link = document.querySelector<HTMLLinkElement>('link[rel="stylesheet"][href*="fonts.googleapis"]')
      if (link?.sheet) resolve()
      else window.setTimeout(check, 40)
    }
    check()
  })
  const faces = sheetLoaded.then(() =>
    Promise.all([
      document.fonts.load('600 64px "Playfair Display"', 'Rajiv Pathak'),
      document.fonts.load('400 28px Kalam', 'राजीव पाठक'),
      document.fonts.load('400 16px "DM Sans"', 'Cinematographer'),
    ]),
  )
  const timeout = new Promise<void>((resolve) => window.setTimeout(resolve, FONT_WAIT_MS))
  return Promise.race([faces.then(() => undefined), timeout]).catch(() => undefined)
}

/**
 * Opening title card: letterbox bars close in, the logo draws itself on like a
 * grease-pencil sketch, the name settles under it, then the card fades to
 * reveal the page. ~2.3s; click, scroll or press any key to skip.
 */
export function TitleCard({ onReveal, onDone }: TitleCardProps) {
  const [bars, setBars] = useState(false)
  const [title, setTitle] = useState(false)
  const [fade, setFade] = useState(false)
  const callbacks = useRef({ onReveal, onDone })
  callbacks.current = { onReveal, onDone }
  const timers = useRef<number[]>([])
  const lifted = useRef(false)

  const lift = () => {
    if (lifted.current) return
    lifted.current = true
    timers.current.forEach(clearTimeout)
    setFade(true)
    callbacks.current.onReveal()
    timers.current = [window.setTimeout(() => callbacks.current.onDone(), FADE_MS)]
  }
  const liftRef = useRef(lift)
  liftRef.current = lift

  useEffect(() => {
    // Hold the page still while the card is up.
    document.documentElement.style.overflow = 'hidden'
    let cancelled = false
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms))
    const start = performance.now()
    at(50, () => setBars(true))

    // The logo + name come in once the fonts are ready (or after a short cap).
    siteFontsReady().then(() => {
      if (cancelled || lifted.current) return
      const wait = Math.max(0, 350 - (performance.now() - start))
      at(wait, () => setTitle(true))
      at(wait + 1550, () => setTitle(false))
      at(wait + 1750, () => setBars(false))
      at(wait + 2000, () => liftRef.current())
    })

    const skip = () => liftRef.current()
    window.addEventListener('keydown', skip)
    window.addEventListener('wheel', skip, { passive: true })
    window.addEventListener('touchstart', skip, { passive: true })
    return () => {
      cancelled = true
      timers.current.forEach(clearTimeout)
      timers.current = []
      lifted.current = false
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', skip)
      window.removeEventListener('wheel', skip)
      window.removeEventListener('touchstart', skip)
    }
  }, [])

  useEffect(() => {
    if (fade) document.documentElement.style.overflow = ''
  }, [fade])

  return (
    <div className={cx('title-card', fade && 'fade')} onClick={lift} aria-hidden="true">
      <div className={cx('tc-bar tc-top', bars && 'in')} />
      <div className={cx('tc-bar tc-bot', bars && 'in')} />
      <div className="tc-grain" />
      <div className={cx('tc-title', title && 'show')}>
        <LogoMark className="tc-logo" />
        <h2>Rajiv Pathak</h2>
        <span className="tc-deva" lang="ne">
          राजीव पाठक
        </span>
        <div className="tc-line" />
        <p>Cinematographer, photographer and editor</p>
      </div>
    </div>
  )
}
