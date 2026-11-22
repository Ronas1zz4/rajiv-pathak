import { clients } from '../data/content'
import { useInView } from '../hooks/useInView'
import { cx } from '../lib/cx'
import { Section } from './ui/Section'
import { SectionHeading } from './ui/SectionHeading'

export function Clients() {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <Section id="clients" className="text-center">
      <SectionHeading label="Trusted By" title="Clients & Brands" center />
      <div ref={ref} className={cx('fu-simple', inView && 'go')}>
        <p className="mb-[50px] text-xs tracking-[4px] text-muted uppercase">
          Brands &amp; organizations I've had the honor of working with
        </p>
        <div className="flex flex-wrap justify-center gap-10">
          {clients.map((name) => (
            <div
              key={name}
              className="border border-line px-7 py-4 text-[13px] tracking-[3px] text-muted uppercase transition-colors duration-300 hover:border-gold hover:text-gold"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
