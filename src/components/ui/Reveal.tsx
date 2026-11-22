import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'
import { cx } from '../../lib/cx'

interface RevealProps {
  children?: ReactNode
  className?: string
  style?: CSSProperties
  /** Stagger index; maps to the [data-d] transition delays. */
  delay?: number
  /** Reveal style: `fu-simple` (default), `fu`, or none for custom classes. */
  variant?: 'fu-simple' | 'fu' | 'none'
  as?: 'div' | 'span' | 'p'
}

/** Fades/slides its content in when scrolled into view. */
export function Reveal({ children, className, style, delay, variant = 'fu-simple', as = 'div' }: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const Tag = as as 'div'
  return (
    <Tag
      ref={ref}
      className={cx(variant !== 'none' && variant, inView && 'go', className)}
      style={style}
      data-d={delay}
    >
      {children}
    </Tag>
  )
}
