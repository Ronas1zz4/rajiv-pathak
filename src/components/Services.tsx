import { services } from '../data/content'
import { useInView } from '../hooks/useInView'
import { cx } from '../lib/cx'
import { Section } from './ui/Section'
import { SectionHeading } from './ui/SectionHeading'
import { SplitWords } from './ui/SplitWords'

function ServiceItem({ title, body, index }: { title: string; body: string; index: number }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={cx('service-item', inView && 'go')} data-d={index + 1}>
      <span className="service-num" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <h3>
        <SplitWords text={title} active={inView} baseDelay={200} whole />
      </h3>
      <p>{body}</p>
    </div>
  )
}

export function Services() {
  return (
    <Section id="services">
      <SectionHeading label="What I Offer" title="Services" split drawLine />
      <div className="services-grid">
        {services.map((s, i) => (
          <ServiceItem key={s.title} {...s} index={i} />
        ))}
      </div>
    </Section>
  )
}
