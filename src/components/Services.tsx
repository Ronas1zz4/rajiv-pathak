import { services, type Service } from '../data/content'
import { portfolio } from '../data/portfolio'
import { enquire } from '../lib/scroll'
import { SectionTitle } from './ui/SectionTitle'

/** Which portfolio frame previews each service on hover. */
const PREVIEW: Record<string, string> = {
  'Film / Commercial': 'Golden Hour Nagarkot',
  Documentary: 'Faces of Kathmandu',
  'Photography Session': 'Riya — Rooftop',
  'Post-Production / Editing': 'Gold & Shadow',
  'Aerial / Drone': 'Annapurna at Dawn',
  'Workshop / Mentorship': 'Maya — Low Light',
}

const listToSentence = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : (items[0] ?? '')

function ServiceRow({ service }: { service: Service }) {
  const preview = portfolio.find((p) => p.title === PREVIEW[service.projectType])
  return (
    <li className="svc">
      <div className="relative">
        <h3 className="svc-title">{service.title}</h3>
        {preview && (
          <span className="svc-thumb" aria-hidden="true">
            <span style={{ background: preview.background }} />
          </span>
        )}
      </div>
      <div className="svc-body">
        <p className="max-w-[52ch] text-[17px] leading-[1.7] text-body/85">{service.body}</p>
        <p className="mt-3 text-[15px] text-muted">
          <span className="font-semibold text-strong">Includes</span> {listToSentence(service.includes)}.
        </p>
      </div>
      <button
        type="button"
        className="svc-cta"
        onClick={() => enquire(service.projectType)}
        aria-label={`Enquiry about ${service.title}`}
      >
        Enquiry
      </button>
    </li>
  )
}

/** Services — a rate card on the table. "Enquiry" pre-fills the contact form. */
export function Services() {
  return (
    <section id="services" className="table-section">
      <div className="paper theme-light tape tape-r mx-auto max-w-[1280px] p-[clamp(24px,4.5vw,72px)]">
        <SectionTitle title="What I can make for you" nepali="सेवा">
          From a single portrait to a full production crew. Pick what fits, or{' '}
          <button
            type="button"
            className="cursor-pointer font-semibold text-strong underline decoration-copper decoration-2 underline-offset-4 hover:text-accent"
            onClick={() => enquire('Other')}
          >
            describe something else
          </button>
          .
        </SectionTitle>
        <ul>
          {services.map((s) => (
            <ServiceRow key={s.title} service={s} />
          ))}
        </ul>
      </div>
    </section>
  )
}
