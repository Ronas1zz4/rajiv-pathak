import { services, type Service } from '../data/content'
import { workBySlug } from '../data/portfolio'
import { LazyImg } from './ui/Photo'
import { enquire } from '../lib/scroll'
import { SectionTitle } from './ui/SectionTitle'

/** Which portfolio frame previews each service on hover. */
const PREVIEW: Record<string, string> = {
  'Film / Commercial': 'byd-sealion-launch',
  Documentary: 'flags-crowd',
  'Photography Session': 'window-light',
  'Post-Production / Editing': 'smoke-bw',
  'Aerial / Drone': 'himalaya-rider',
  'Workshop / Mentorship': 'fonepay-school-talk',
}

const listToSentence = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : (items[0] ?? '')

function ServiceRow({ service }: { service: Service }) {
  const slug = PREVIEW[service.projectType]
  const preview = slug ? workBySlug(slug) : undefined
  return (
    <li className="svc">
      <div className="relative">
        <h3 className="svc-title">{service.title}</h3>
        {preview && (
          <span className="svc-thumb" aria-hidden="true">
            <LazyImg src={preview.thumb} width={400} height={400} alt="" />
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
