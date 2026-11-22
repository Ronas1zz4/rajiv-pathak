import { useState, type FormEvent } from 'react'
import { contactDetails, projectTypes, socials } from '../data/content'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'
import { SectionHeading } from './ui/SectionHeading'

const inputClass =
  'w-full border border-line bg-dark3 px-[18px] py-3.5 font-sans text-sm font-light text-text outline-none transition-colors duration-300 placeholder:text-muted focus:border-gold'

export function Contact() {
  const [sent, setSent] = useState(false)

  // No backend yet — hook this up to a form service or API route.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <Section id="contact" alt>
      <SectionHeading label="Get In Touch" title="Let's Create Together" />
      <div className="mt-[60px] grid grid-cols-2 gap-20 max-md:grid-cols-1">
        <Reveal className="flex flex-col gap-6">
          <p className="mb-4 leading-[1.9] font-light text-muted">
            Have a project in mind? I'd love to hear about it. Whether it's a film, a photo session, or a full
            production — let's talk.
          </p>
          {contactDetails.map((d) => (
            <div key={d.label}>
              <div className="mb-1 text-[11px] tracking-[2px] text-gold uppercase">{d.label}</div>
              <div className="text-[15px] font-light">{d.value}</div>
            </div>
          ))}
          <div className="mt-4 flex gap-3">
            {socials.map((s) => (
              <div
                key={s}
                className="flex size-11 cursor-pointer items-center justify-center border border-line text-[11px] tracking-[.5px] transition-colors duration-300 hover:border-gold hover:text-gold"
              >
                {s}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={2}>
          <form className="flex flex-col gap-4" onSubmit={onSubmit}>
            <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
              <input
                className={inputClass}
                placeholder="Your Name"
                type="text"
                name="name"
                aria-label="Your name"
                required
              />
              <input
                className={inputClass}
                placeholder="Your Email"
                type="email"
                name="email"
                aria-label="Your email"
                required
              />
            </div>
            <input className={inputClass} placeholder="Subject" type="text" name="subject" aria-label="Subject" />
            <select
              className={`${inputClass} cursor-pointer`}
              name="projectType"
              aria-label="Project type"
              defaultValue=""
            >
              <option value="" disabled>
                Project Type
              </option>
              {projectTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <textarea
              className={`${inputClass} min-h-[120px] resize-y`}
              placeholder="Tell me about your project..."
              name="message"
              aria-label="Message"
            />
            <button
              type="submit"
              className="w-full cursor-pointer bg-gold px-6 py-4 font-sans text-xs font-medium tracking-[3px] text-dark uppercase transition-colors duration-300 hover:bg-gold2"
            >
              {sent ? 'Thank you — message noted' : 'Send Message →'}
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
