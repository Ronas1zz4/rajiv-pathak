import { useEffect, useRef } from 'react'
import { disciplines } from '../../data/content'
import { scrollToSection } from '../../lib/scroll'

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    let dispose: (() => void) | undefined
    let cancelled = false
    // three.js is loaded lazily so it doesn't block the intro.
    import('./heroScene').then(({ createHeroScene }) => {
      if (cancelled || !canvasRef.current || !heroRef.current) return
      try {
        dispose = createHeroScene(canvasRef.current, heroRef.current)
      } catch {
        // WebGL unavailable — the hero still works without the 3D backdrop.
      }
    })
    return () => {
      cancelled = true
      dispose?.()
    }
  }, [])

  return (
    <section id="hero" ref={heroRef}>
      <canvas className="hero-3d" ref={canvasRef} aria-hidden="true" />
      <div className="film-grain" />
      <div className="hero-bloom" />
      <div className="hero-ghost-name" aria-hidden="true">
        Pathak
      </div>
      <div className="fc fc-tl" />
      <div className="fc fc-tr" />
      <div className="fc fc-bl" />
      <div className="fc fc-br" />

      {/* Film leader — left column */}
      <div className="hero-leader" aria-hidden="true">
        <div className="leader-line" />
        <div className="leader-frames">
          {['00', '01', '02', '03', '04', '05'].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
        <div className="leader-line" />
      </div>

      <div className="hero-main">
        <div className="hero-location">Kathmandu &nbsp;·&nbsp; Nepal</div>
        <h1 className="hero-name-jp">
          Rajiv<em>Pathak</em>
        </h1>
        <p className="hero-tagline">
          Cinematographer, photographer, and editor — a singular eye across still and moving image.
        </p>

        <div className="hero-disciplines">
          {disciplines.map((name, i) => (
            <div className="discipline-row" key={name}>
              <span className="discipline-index">{String(i + 1).padStart(2, '0')}</span>
              <span className="discipline-name">{name}</span>
              <span className="discipline-rule" />
            </div>
          ))}
        </div>

        <div className="hero-cta-jp">
          <button type="button" className="btn-jp-primary" onClick={() => scrollToSection('portfolio')}>
            View the Work
          </button>
          <button type="button" className="btn-jp-ghost" onClick={() => scrollToSection('contact')}>
            Begin a Project
          </button>
        </div>
      </div>

      <div className="hero-scroll-jp" aria-hidden="true">
        <div className="scroll-pip" />
        <span>Scroll</span>
      </div>

      <div className="hero-year">© 2025</div>
    </section>
  )
}
