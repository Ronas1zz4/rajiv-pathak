import { LazyImg } from './ui/Photo'
import aboutImage from '../assets/about.webp'
import { aboutParagraphs, aboutTags, clients, industries, stats } from '../data/content'
import { CvButton } from './ui/CvButton'
import { Grease } from './ui/Grease'
import { SectionTitle } from './ui/SectionTitle'

// The numbers, written as notes in the margin rather than as a stats row.
const tally = [
  `${stats[0].target} years behind the lens`,
  `${stats[1].target}+ projects delivered`,
  `${stats[2].target}+ clients`,
  `${clients.length} brands, ${industries.length} industries`,
]

const listToSentence = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : (items[0] ?? '')

/** About — a taped print on the table, a grease-pencil tally, and the story. */
export function About() {
  const disciplines = listToSentence(aboutTags)
  return (
    <section id="about" className="table-section">
      {/* Desktop: print on the left, title + story on the right. Stacked: title, print, story. */}
      <div className="about-grid mx-auto max-w-[1280px]">
        <div className="[grid-area:title]">
          <SectionTitle title="Hello, I'm Rajiv." nepali="नमस्ते" className="max-lg:mb-4" />
        </div>

        {/* Print + tally */}
        <div className="relative mx-auto w-full max-w-[440px] [grid-area:print] lg:sticky lg:top-28">
          <figure className="print tape">
            <LazyImg
              src={aboutImage}
              width={900}
              height={1125}
              alt="A lone speaker at a podium before a towering red velvet stage curtain, photographed by Rajiv Pathak"
            />
            <figcaption className="absolute right-5 bottom-4 left-5 hand text-[24px] text-olive">
              one of my favourite frames
            </figcaption>
          </figure>
          <ul className="tally mt-12 ml-4 space-y-3 hand text-[25px] text-clay" aria-label="At a glance">
            {tally.map((line) => (
              <li key={line}>
                <Grease shape="tick" on className="top-1 left-0 size-7" />
                {line}
              </li>
            ))}
          </ul>
        </div>

        {/* Story */}
        <div className="[grid-area:story]">
          <div className="max-w-[62ch] space-y-5">
            {aboutParagraphs.map((text, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'font-display text-[clamp(21px,1.7vw,25px)] leading-[1.5] text-strong'
                    : 'text-[18px] leading-[1.75] text-body/85'
                }
              >
                {text}
              </p>
            ))}
            <p className="text-[18px] leading-[1.75] text-body/85">
              Day to day that means {disciplines} — from the first location scout to the final colour pass.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-3">
              <CvButton />
              <span className="hand text-[22px] text-clay">roles, education &amp; skills</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
