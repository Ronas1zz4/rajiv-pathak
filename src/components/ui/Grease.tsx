import type { CSSProperties } from 'react'
import { cx } from '../../lib/cx'

const SHAPES = {
  // A hand-drawn loop that overshoots its start, like a real grease-pencil circle.
  circle: {
    viewBox: '0 0 200 120',
    width: 2.4,
    d: 'M 52 16 C 100 2, 182 12, 190 54 C 198 98, 118 118, 64 108 C 18 99, 4 68, 16 42 C 26 22, 66 8, 114 12',
  },
  underline: { viewBox: '0 0 200 14', width: 3, d: 'M 3 9 C 40 4, 90 12, 132 7 C 160 4, 182 8, 197 5' },
  tick: { viewBox: '0 0 40 40', width: 4.6, d: 'M 5 22 C 9 26, 13 30, 16 34 C 22 22, 28 13, 36 5' },
}

interface GreaseProps {
  shape: keyof typeof SHAPES
  /** Draw the mark (it animates in when this turns true). */
  on?: boolean
  className?: string
  style?: CSSProperties
}

/** A grease-pencil mark: circle, underline or tick. Colour comes from `currentColor`. */
export function Grease({ shape, on = false, className, style }: GreaseProps) {
  const { viewBox, d, width } = SHAPES[shape]
  return (
    <svg
      className={cx('grease', on && 'on', className)}
      viewBox={viewBox}
      preserveAspectRatio="none"
      style={style}
      aria-hidden="true"
    >
      <path d={d} pathLength={1} strokeWidth={width} />
    </svg>
  )
}

/** Shared SVG filters: roughened grease-pencil strokes and the deckled Lokta paper edge. Render once. */
export function GreaseDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <filter id="grease-rough" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4" />
      </filter>
      {/* Handmade-paper edge: low + high frequency wobble so the border looks torn, not wavy */}
      <filter id="deckle" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="4" seed="11" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  )
}
