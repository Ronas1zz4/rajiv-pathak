import { awards } from '../data/content'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'
import { SectionHeading } from './ui/SectionHeading'

export function Awards() {
  return (
    <Section id="awards" alt>
      <SectionHeading label="Recognition" title="Awards & Achievements" />
      <div className="mt-[60px] grid grid-cols-2 gap-0.5 max-md:grid-cols-1">
        {awards.map((award, i) => (
          <Reveal
            key={award.title}
            delay={i || undefined}
            className="group flex items-start gap-5 border border-line p-8 hover:border-gold"
          >
            <div className="w-0.5 shrink-0 self-stretch bg-gold opacity-50 transition-opacity duration-300 group-hover:opacity-100" />
            <div>
              <h4 className="mb-1 font-serif text-base">{award.title}</h4>
              <p className="text-[13px] font-light text-muted">{award.org}</p>
              <div className="mt-1.5 text-[11px] tracking-[2px] text-gold">{award.year}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
