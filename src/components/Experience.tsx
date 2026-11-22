import { experience } from '../data/content'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'
import { SectionHeading } from './ui/SectionHeading'

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading label="Journey" title="Experience & Timeline" />
      <div className="relative mt-[60px] pl-10 before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-line">
        {experience.map((job, i) => (
          <Reveal key={job.years} delay={i || undefined} className="relative pb-[50px]">
            <div className="absolute top-1 -left-11 size-2 rounded-full bg-gold" />
            <div className="mb-2 text-[11px] tracking-[3px] text-gold uppercase">{job.years}</div>
            <h3 className="mb-1 font-serif text-xl">{job.role}</h3>
            <div className="mb-2.5 text-[13px] font-light text-muted">{job.company}</div>
            <p className="text-sm leading-[1.7] font-light text-muted">{job.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
