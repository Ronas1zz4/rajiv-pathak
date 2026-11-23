import { cx } from '../../lib/cx'

/** Rajiv's CV (public/cv), downloaded with a readable file name. */
export const CV_URL = `${import.meta.env.BASE_URL}cv/Rajiv-Pathak-CV.pdf`

export function CvButton({ className, variant = 'btn' }: { className?: string; variant?: 'btn' | 'btn-line' }) {
  return (
    <a href={CV_URL} download="Rajiv-Pathak-CV.pdf" className={cx(variant, className)}>
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 4v11" />
        <path d="m7 10 5 5 5-5" />
        <path d="M5 20h14" />
      </svg>
      Download CV
      <span className="text-[0.8em] opacity-70">PDF</span>
    </a>
  )
}
