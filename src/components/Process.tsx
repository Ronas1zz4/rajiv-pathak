import { processSteps } from '../data/content'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'
import { SectionHeading } from './ui/SectionHeading'

export function Process() {
  return (
    <Section id="process">
      <SectionHeading label="How I Work" title="My Process" />
      <div className="relative mt-[60px] grid grid-cols-4 before:absolute before:top-6 before:right-[12%] before:left-[12%] before:h-px before:bg-line max-md:grid-cols-2 max-md:before:hidden">
        {processSteps.map((step, i) => (
          <Reveal key={step.title} delay={i ? i * 2 : undefined} className="px-5 text-center">
            <div className="relative z-1 mx-auto mb-5 flex size-12 items-center justify-center rounded-full border border-gold bg-dark font-display text-xl text-gold">
              {String(i + 1).padStart(2, '0')}
            </div>
            <h4 className="mb-2 text-sm">{step.title}</h4>
            <p className="text-xs leading-[1.6] font-light text-muted">{step.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
