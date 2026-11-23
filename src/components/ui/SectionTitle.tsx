import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'

interface SectionTitleProps {
  title: string
  /** The section's name in Nepali, set beside the title like a handwritten note. */
  nepali?: string
  /** Optional short line under the title. */
  children?: ReactNode
  className?: string
}

/** Section heading: Playfair Display title with its Nepali name handwritten alongside. */
export function SectionTitle({ title, nepali, children, className }: SectionTitleProps) {
  return (
    <header className={cx('mb-12 max-w-[920px]', className)}>
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
        <h2 className="font-display text-[clamp(42px,5.4vw,80px)] leading-[1.02] font-semibold tracking-[-0.015em] text-strong">
          {title}
        </h2>
        {nepali && (
          <span lang="ne" className="-rotate-2 hand text-[clamp(24px,2.4vw,32px)] text-accent" aria-hidden="true">
            {nepali}
          </span>
        )}
      </div>
      {children && <div className="mt-5 max-w-[58ch] text-[18px] leading-[1.65] text-muted">{children}</div>}
    </header>
  )
}
