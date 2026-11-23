import { LazyImg } from './ui/Photo'
import type { CSSProperties } from 'react'
import { clients, testimonials } from '../data/content'
import { LogoMarquee } from './ui/LogoMarquee'
import { SectionTitle } from './ui/SectionTitle'

// Each note sits at a slightly different angle, as if pinned by hand.
const ANGLES = ['-2deg', '1.5deg', '-1deg']

/** What clients say — notes pinned to the table, then a scrolling strip of client logos. */
export function Voices() {
  return (
    <section id="testimonials" className="table-section">
      <div className="mx-auto max-w-[1280px]">
        <SectionTitle title="What clients say" nepali="भनाइ" />

        <ul className="grid grid-cols-3 items-start gap-[clamp(20px,3vw,40px)] max-lg:max-w-[620px] max-lg:grid-cols-1">
          {testimonials.map((t, i) => (
            <li
              key={t.name}
              className="note paper theme-light tape p-8 pt-10 max-md:p-6 max-md:pt-9"
              style={{ '--r': ANGLES[i % ANGLES.length] } as CSSProperties}
            >
              <figure>
                <blockquote className="font-display text-[clamp(19px,1.5vw,22px)] leading-[1.5] text-strong">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-4">
                  <LazyImg src={t.logo} alt="" className="note-logo" width={52} height={52} />
                  <div>
                    <div className="hand text-[26px] leading-tight text-copper">{t.name}</div>
                    <div className="text-[15px] font-semibold text-muted">{t.company}</div>
                  </div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        {/* Teams worked with — a slow scrolling strip of logos */}
        <div className="mt-[clamp(72px,9vw,128px)]">
          <p className="mb-6 text-center text-[16px] text-muted">Teams I've worked with</p>
          <LogoMarquee logos={clients} label="Teams I've worked with" />
        </div>
      </div>
    </section>
  )
}
