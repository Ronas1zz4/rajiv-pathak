import gearBackground from '../assets/gear-bg.jpg'
import { gear, type GearGroup } from '../data/content'
import { useInView } from '../hooks/useInView'
import { cx } from '../lib/cx'
import { SectionHeading } from './ui/SectionHeading'

function GearCard({ group, index }: { group: GearGroup; index: number }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={cx('gear-card', inView && 'go')} data-d={index + 1}>
      <div className="gear-corner tl" />
      <div className="gear-corner br" />
      <div className="gear-index">{group.index}</div>
      <h4>{group.title}</h4>
      <div className="gear-divider" />
      <ul>
        {group.items.map((item, i) => (
          <li key={item.name} data-d={i + 1}>
            <span className="gear-item-name">{item.name}</span>
            <span className="gear-item-spec">{item.spec}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Equipment() {
  return (
    <section id="equipment">
      <div className="gear-bg" style={{ backgroundImage: `url(${gearBackground})` }} aria-hidden="true" />
      <div className="gear-bg-scrim" />
      <SectionHeading className="relative z-1" label="Tools of the Trade" title="My Equipment" split drawLine />
      <div className="gear-grid">
        {gear.map((g, i) => (
          <GearCard key={g.title} group={g} index={i} />
        ))}
      </div>
    </section>
  )
}
