import { useEffect, useRef, type RefObject } from 'react'

const BLADES = 8
const R = 100 // iris radius in SVG units
const STOPS = ['1.4', '2', '2.8', '4', '5.6', '8', '11', '16', '22']
const STOP_DEG = 26 // spacing of the f-numbers on the ring
const REST = 3.4 // stop the lens settles at when nobody is pointing at it

/** Hole radius for a (fractional) stop index: each stop narrows the opening. */
const holeRadius = (s: number) => 84 * Math.pow(0.78, s)

/** Iris blades for a given opening: the hole polygon plus a seam per blade. */
function irisGeometry(s: number) {
  const r = holeRadius(s)
  const turn = (84 - r) * 0.022 // blades rotate as they close
  const pts = Array.from({ length: BLADES }, (_, i) => {
    const a = (i / BLADES) * Math.PI * 2 + turn
    return [r * Math.cos(a), r * Math.sin(a)] as const
  })
  const hole = `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`
  const seams = pts
    .map(([x0, y0], i) => {
      const [x1, y1] = pts[(i + 1) % BLADES]
      const len = Math.hypot(x1 - x0, y1 - y0) || 1
      const dx = (x1 - x0) / len
      const dy = (y1 - y0) / len
      // Extend the edge past the next vertex until it meets the outer circle.
      const b = x1 * dx + y1 * dy
      const t = -b + Math.sqrt(b * b - (x1 * x1 + y1 * y1 - R * R))
      return `M${x1.toFixed(2)} ${y1.toFixed(2)}L${(x1 + dx * t).toFixed(2)} ${(y1 + dy * t).toFixed(2)}`
    })
    .join('')
  return { hole, seams, r }
}

/**
 * A lens aperture lying on the table. It opens as the pointer comes near and
 * stops down as it moves away; the f-stop ring turns with it. On touch screens it
 * breathes slowly by itself; with reduced motion it stays still.
 */
export function HeroIris({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) {
  const rootRef = useRef<SVGSVGElement>(null)
  const holeRef = useRef<SVGPathElement>(null)
  const seamsRef = useRef<SVGPathElement>(null)
  const glowRef = useRef<SVGCircleElement>(null)
  const ringRef = useRef<SVGGElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const svg = rootRef.current
    if (!section || !svg) return

    let cur = REST
    let target = REST
    let raf = 0

    const draw = (s: number) => {
      const { hole, seams, r } = irisGeometry(s)
      holeRef.current?.setAttribute('d', `M${-R} 0a${R} ${R} 0 1 0 ${R * 2} 0a${R} ${R} 0 1 0 ${-R * 2} 0${hole}`)
      seamsRef.current?.setAttribute('d', seams)
      glowRef.current?.setAttribute('r', (r * 1.25).toFixed(2))
      ringRef.current?.setAttribute('transform', `rotate(${(-s * STOP_DEG).toFixed(2)})`)
    }
    draw(cur)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const step = () => {
      cur += (target - cur) * 0.1
      draw(cur)
      raf = Math.abs(target - cur) > 0.002 ? requestAnimationFrame(step) : 0
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(step)
    }

    // Touch / no hover: breathe slowly between f/2.8 and f/11 — only while the
    // hero is on screen, so the loop costs nothing once you have scrolled on.
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const t0 = performance.now()
      const breathe = (now: number) => {
        draw(4 + 2 * Math.sin((now - t0) / 2600))
        raf = requestAnimationFrame(breathe)
      }
      const io = new IntersectionObserver(([e]) => {
        cancelAnimationFrame(raf)
        raf = e.isIntersecting ? requestAnimationFrame(breathe) : 0
      })
      io.observe(section)
      return () => {
        io.disconnect()
        cancelAnimationFrame(raf)
      }
    }

    const onMove = (e: PointerEvent) => {
      const b = svg.getBoundingClientRect()
      const d = Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height / 2))
      // Wide open over the lens, fully stopped down a lens-width away.
      target = Math.min(STOPS.length - 1, Math.max(0, (d / (b.width * 0.95)) * (STOPS.length - 1)))
      kick()
    }
    const onLeave = () => {
      target = REST
      kick()
    }
    section.addEventListener('pointermove', onMove)
    section.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerleave', onLeave)
    }
  }, [sectionRef])

  return (
    <svg ref={rootRef} className="hero-iris" viewBox="-150 -150 300 300" aria-hidden="true">
      <defs>
        <radialGradient id="iris-light">
          <stop offset="0" style={{ stopColor: 'var(--sunlit-clay)', stopOpacity: 0.75 }} />
          <stop offset=".55" style={{ stopColor: 'var(--sunlit-clay)', stopOpacity: 0.25 }} />
          <stop offset="1" style={{ stopColor: 'var(--sunlit-clay)', stopOpacity: 0 }} />
        </radialGradient>
      </defs>

      {/* Light coming through the opening */}
      <circle ref={glowRef} className="hero-iris-glow" r="60" fill="url(#iris-light)" />

      {/* Blades: the disc with the hole cut out, plus the seams between blades */}
      <path ref={holeRef} className="hero-iris-blades" fillRule="evenodd" />
      <path ref={seamsRef} className="hero-iris-seams" />
      <circle r={R} className="hero-iris-rim" />

      {/* Aperture ring with engraved f-numbers; the clay notch marks the current stop */}
      <circle r="128" className="hero-iris-rim" />
      <g ref={ringRef}>
        {Array.from({ length: (STOPS.length - 1) * 2 + 1 }, (_, i) => (
          <line key={i} y1={-112} y2={i % 2 ? -116 : -120} transform={`rotate(${(i * STOP_DEG) / 2})`} className="hero-iris-tick" />
        ))}
        {STOPS.map((f, i) => (
          <text key={f} y={-134} transform={`rotate(${i * STOP_DEG})`} className="hero-iris-num">
            {f}
          </text>
        ))}
      </g>
      <path d="M0 -101l-5 -9h10z" className="hero-iris-notch" />
    </svg>
  )
}
