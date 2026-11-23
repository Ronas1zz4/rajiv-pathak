import { cx } from '../../lib/cx'

/**
 * Rajiv Pathak's mark: R + P + camera in one line drawing. The R is the left of
 * the camera body, the P's bowl is the lens — a glass with a sunlit-clay
 * aperture ring, iris and a glint — and the shutter button sits on the body.
 * Ink follows the theme via `currentColor`; the lens and shutter use the accent.
 */
export function LogoMark({ className }: { className?: string }) {
  const accent = { stroke: 'var(--accent-ui, #dda15e)' }
  return (
    <svg
      viewBox="0 0 100 72"
      className={cx('shrink-0 overflow-visible', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Body + P stem: R stem → top → viewfinder hump → right side → bottom → up into the lens */}
      <path d="M7 66V20a6 6 0 0 1 6-6H42L47 6H69L74 14H89a6 6 0 0 1 6 6V60a6 6 0 0 1-6 6H44V25" pathLength={1} className="logo-line" />
      {/* R bowl + leg */}
      <path d="M7 38H19a12 12 0 0 0 0-24" pathLength={1} className="logo-line" />
      <path d="M17 38 28 66" pathLength={1} className="logo-line" />
      {/* Lens = the P's bowl */}
      <circle cx="58" cy="40" r="14" pathLength={1} className="logo-line" />
      {/* Shutter button on the body, aperture ring, iris, glint */}
      <path d="M78 14V9.5H88V14" className="logo-shutter" style={accent} strokeWidth="5" />
      <circle cx="58" cy="40" r="8.2" style={accent} strokeWidth="2.2" className="logo-ring" />
      <circle cx="58" cy="40" r="3.4" className="logo-iris" style={{ fill: 'var(--accent-ui, #dda15e)' }} stroke="none" />
      <path d="M51.5 33.5a9 9 0 0 1 4-2.4" strokeWidth="2" strokeOpacity=".8" className="logo-glint" />
    </svg>
  )
}
