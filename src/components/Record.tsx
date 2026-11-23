import { experience, industries } from '../data/content'
import { CvButton } from './ui/CvButton'
import { Grease } from './ui/Grease'
import { SectionTitle } from './ui/SectionTitle'

/** Track record — a CV sheet: roles in order, and the brands shot for, ticked off in grease pencil. */
export function Record() {
  return (
    <section id="experience" className="table-section">
      <div className="paper theme-light tape mx-auto max-w-[1280px] p-[clamp(24px,4.5vw,72px)]">
        <SectionTitle title="Where I've been" nepali="अनुभव">
          The full story — roles, education and skills — is in my CV.
          <span className="mt-5 block">
            <CvButton />
          </span>
        </SectionTitle>

        <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-[clamp(40px,6vw,96px)] max-lg:grid-cols-1">
          <div>
            <h3 className="mb-6 font-display text-[22px] font-semibold text-strong">Roles</h3>
            <ol className="border-l-2 border-line">
              {experience.map((job, i) => (
                <li key={job.role} className="relative pb-11 pl-8 last:pb-0">
                  <span
                    className={`absolute top-2.5 -left-[7px] size-3 rounded-full border-2 border-copper ${i === 0 ? 'bg-copper' : 'bg-page'}`}
                    aria-hidden="true"
                  />
                  <h4 className="font-display text-[26px] leading-[1.15] font-medium text-strong">{job.role}</h4>
                  <div className="mt-1 hand text-[24px] text-copper">{job.company}</div>
                  <p className="mt-2 max-w-[56ch] text-[16px] leading-[1.7] text-body/85">{job.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="mb-6 font-display text-[22px] font-semibold text-strong">Brands I've shot for</h3>
            <ul className="space-y-7">
              {industries.map((group) => (
                <li key={group.sector} className="relative pl-11">
                  <Grease shape="tick" on className="top-0.5 left-0 size-8 text-copper" />
                  <div className="font-display text-[22px] leading-[1.2] font-medium text-strong">{group.sector}</div>
                  <div className="mt-1 text-[15px] text-muted">{group.brands.join(' · ')}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
