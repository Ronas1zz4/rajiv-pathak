import { useInView } from '../../hooks/useInView'
import { cx } from '../../lib/cx'
import { SplitWords } from './SplitWords'

interface SectionHeadingProps {
  label: string
  title: string
  /** Animate the title word by word. */
  split?: boolean
  /** Draw the divider in when it scrolls into view. */
  drawLine?: boolean
  /** Hide the divider. */
  noDivider?: boolean
  center?: boolean
  className?: string
}

export function SectionHeading({
  label,
  title,
  split = false,
  drawLine = false,
  noDivider = false,
  center = false,
  className,
}: SectionHeadingProps) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const [lineRef, lineInView] = useInView<HTMLDivElement>()

  return (
    <div ref={ref} className={cx('fu-simple', inView && 'go', center && 'text-center', className)}>
      <div className="mb-3 text-[10px] tracking-[6px] text-gold uppercase">{label}</div>
      <h2 className="mb-5 font-serif text-[clamp(36px,5vw,64px)] leading-[1.1] font-bold italic">
        {split ? <SplitWords text={title} active={inView} /> : title}
      </h2>
      {!noDivider && (
        <div
          ref={lineRef}
          className={cx(
            'my-[30px] h-0.5 w-[60px] bg-gold',
            center && 'mx-auto',
            drawLine && 'line-draw',
            drawLine && lineInView && 'go',
          )}
        />
      )}
    </div>
  )
}
