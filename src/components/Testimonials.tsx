import { testimonials } from '../data/content'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'
import { SectionHeading } from './ui/SectionHeading'

export function Testimonials() {
  return (
    <Section id="testimonials" alt>
      <SectionHeading label="Kind Words" title="Testimonials" />
      <div className="mt-[60px] grid grid-cols-3 gap-0.5 max-md:grid-cols-1">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i ? i * 2 : undefined} className="border border-line p-9 hover:border-gold">
            <figure>
              <div className="mb-4 font-serif text-[60px] leading-[.8] text-gold italic opacity-30" aria-hidden="true">
                "
              </div>
              <blockquote className="mb-6 text-sm leading-[1.8] font-light text-muted">{t.quote}</blockquote>
              <figcaption className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full border border-line bg-dark3 font-serif text-[13px] tracking-[.5px] text-gold">
                  {t.initials}
                </div>
                <div>
                  <div className="font-serif text-sm font-normal">{t.name}</div>
                  <div className="text-xs font-light text-muted">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
