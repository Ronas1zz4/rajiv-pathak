import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'

interface SectionProps {
  id: string
  children: ReactNode
  /** Alternate (slightly lighter) background. */
  alt?: boolean
  className?: string
}

/** Standard padded page section. */
export function Section({ id, children, alt = false, className }: SectionProps) {
  return (
    <section
      id={id}
      className={cx('px-[60px] py-[100px] max-md:px-6 max-md:py-[70px]', alt ? 'bg-dark2' : 'bg-dark', className)}
    >
      {children}
    </section>
  )
}
