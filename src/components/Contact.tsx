import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { contact, projectTypes, socials, type SocialIcon } from '../data/content'
import { cx } from '../lib/cx'
import { ENQUIRE_EVENT } from '../lib/scroll'
import { Grease } from './ui/Grease'

const ICONS: Record<SocialIcon, ReactNode> = {
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.4 4.8 5-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 5 5 0 0 0 1 2.6 11.3 11.3 0 0 0 4.3 3.8c1.6.7 2.3.7 3.1.6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2l-.5-.4Z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9.75h3.96V21H3V9.75Zm6.46 0h3.8v1.54h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.64 4.74 6.07V21h-3.96v-5.03c0-1.2-.02-2.74-1.67-2.74-1.67 0-1.93 1.3-1.93 2.65V21H9.46V9.75Z" />
    </svg>
  ),
}

const whatsapp = socials.find((s) => s.icon === 'whatsapp')

/** Formspree form ID, from VITE_FORMSPREE_ID in .env (see .env.example). */
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID?.trim()

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'mailto' | 'whatsapp'

const STATUS_TEXT: Record<Status, string> = {
  idle: '',
  sending: 'Sending…',
  sent: "Thank you — your message is in. I'll get back to you soon.",
  error: `That didn't go through. Please try again, or write to ${contact.email}.`,
  mailto: `Opening your email app. If nothing happens, write to ${contact.email}.`,
  whatsapp: 'Opening WhatsApp in a new tab.',
}

const isRealPhone = (phone: string) => /^\+?[\d\s()-]{7,}$/.test(phone)

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 1800)
    return () => clearTimeout(id)
  }, [copied])

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <a
        href={`mailto:${contact.email}`}
        className="font-display text-[clamp(26px,3vw,40px)] leading-tight text-strong underline decoration-clay decoration-2 underline-offset-[6px] transition-colors hover:text-clay"
      >
        {contact.email}
      </a>
      <button
        type="button"
        className={cx('copy-btn', copied && 'is-copied')}
        onClick={() => navigator.clipboard?.writeText(contact.email).then(() => setCopied(true))}
        aria-label="Copy email address"
        title={copied ? 'Copied' : 'Copy email address'}
      >
        {copied ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="8.5" y="8.5" width="11" height="11" rx="2" />
            <path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5" />
          </svg>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email address copied to clipboard' : ''}
      </span>
    </div>
  )
}

/** Contact — the closing scene: an open invitation on the table and a job sheet to fill in. */
export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [projectType, setProjectType] = useState('')
  const [highlight, setHighlight] = useState(false)

  // "Enquiry" on a service pre-selects its project type here.
  useEffect(() => {
    const onEnquire = (e: Event) => {
      const type = (e as CustomEvent<string>).detail
      if (!projectTypes.includes(type)) return
      setProjectType(type)
      setHighlight(true)
    }
    window.addEventListener(ENQUIRE_EVENT, onEnquire)
    return () => window.removeEventListener(ENQUIRE_EVENT, onEnquire)
  }, [])

  useEffect(() => {
    if (!highlight) return
    const id = window.setTimeout(() => setHighlight(false), 2400)
    return () => clearTimeout(id)
  }, [highlight])

  const [via, setVia] = useState<'email' | 'whatsapp'>('email')

  // "Send message" posts to Formspree (VITE_FORMSPREE_ID in .env); WhatsApp opens a pre-filled chat.
  // Without a Formspree ID, or if the request fails, it falls back to the visitor's email app.
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const get = (k: string) => String(data.get(k) ?? '').trim()
    const type = get('projectType')
    const subject = `New project${type ? `: ${type}` : ''} — ${get('name')}`

    if (via === 'whatsapp') {
      const details = [
        type && `Project: ${type}`,
        get('when') && `Timing: ${get('when')}`,
        `Email: ${get('email')}`,
        get('phone') && `Phone: ${get('phone')}`,
      ].filter(Boolean)
      const text = [`Hi Rajiv, I'm ${get('name')}.`, ...details, '', get('message')].join('\n')
      window.open(`${whatsapp?.href ?? 'https://wa.me/'}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
      setStatus('whatsapp')
      return
    }

    const openMailApp = () => {
      const lines = [get('message'), '', '—', `${get('name')} <${get('email')}>`]
      if (get('phone')) lines.push(`Phone: ${get('phone')}`)
      if (get('when')) lines.push(`Timing: ${get('when')}`)
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
    }

    if (!FORMSPREE_ID) {
      openMailApp()
      setStatus('mailto')
      return
    }

    setStatus('sending')
    data.set('_subject', subject)
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setProjectType('')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="table-section contact-section">
      <div className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-start gap-[clamp(48px,7vw,120px)] max-lg:grid-cols-1">
        {/* Invitation */}
        <div className="lg:sticky lg:top-28">
          <span lang="ne" className="block -rotate-2 hand text-[30px] text-clay" aria-hidden="true">
            सम्पर्क
          </span>
          <h2 className="mt-2 font-display text-[clamp(44px,4.8vw,76px)] leading-[0.98] font-semibold tracking-[-0.02em] text-strong">
            Let's make something together.
          </h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.65] text-muted">
            Tell me what you're making, roughly when, and where — a few lines is plenty to start.
          </p>

          <div className="mt-8">
            <CopyEmail />
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 text-[16px] max-sm:grid-cols-1">
            <div>
              <dt className="text-muted">Based in</dt>
              <dd className="text-strong">{contact.location}</dd>
            </div>
            <div>
              <dt className="text-muted">Phone</dt>
              <dd className="text-strong">
                {isRealPhone(contact.phone) ? (
                  <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`} className="hover:text-clay">
                    {contact.phone}
                  </a>
                ) : (
                  contact.phone
                )}
              </dd>
            </div>
            <div>
              <dt className="text-muted">Available for</dt>
              <dd className="text-strong">{contact.availability}</dd>
            </div>
          </dl>

          <ul className="mt-8 flex flex-wrap gap-3" aria-label="Elsewhere">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noreferrer" className="social-chip" title={s.handle}>
                  <span className="social-icon" aria-hidden="true">
                    {ICONS[s.icon]}
                  </span>
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact form, on a sheet of Lokta paper */}
        <form className="paper theme-light tape tape-r contact-form flex flex-col" onSubmit={onSubmit}>
          <div>
            <h3 className="font-display text-[clamp(32px,3vw,40px)] leading-tight font-semibold text-strong">Contact</h3>
            <p className="mt-1 text-[15px] text-muted">A few lines is plenty — send it here, or on WhatsApp if that's easier.</p>
          </div>

          <div className="grid grid-cols-2 gap-x-7 gap-y-6 max-sm:grid-cols-1">
            <div className="field">
              <label htmlFor="f-name">Your name</label>
              <input id="f-name" name="name" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="f-email">Email</label>
              <input id="f-email" name="email" type="email" autoComplete="email" required />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-7 gap-y-6 max-sm:grid-cols-1">
            <div className="field">
              <label htmlFor="f-phone">Phone / WhatsApp</label>
              <input
                id="f-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="+977 98…"
                pattern="[+0-9 ()\-]{7,20}"
                title="Digits, spaces and + only"
              />
            </div>
            <div className="field">
              <label htmlFor="f-when">When</label>
              <input id="f-when" name="when" placeholder="e.g. late March, flexible" />
            </div>
          </div>

          <div className={cx('relative', highlight && 'is-highlight')} role="group" aria-labelledby="f-type-label">
            <p id="f-type-label" className="mb-3 text-[14px] font-semibold text-strong">
              What are we making? <span className="font-normal text-muted">— pick one</span>
            </p>
            <input type="hidden" name="projectType" value={projectType} />
            <div className="relative z-1 flex flex-wrap gap-2">
              {projectTypes.map((t) => {
                const on = projectType === t
                return (
                  <button
                    key={t}
                    type="button"
                    className="chip"
                    aria-pressed={on}
                    onClick={() => setProjectType(on ? '' : t)}
                  >
                    {on && (
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="m3.5 8.5 3 3 6-7" />
                      </svg>
                    )}
                    {t}
                  </button>
                )
              })}
            </div>
            <Grease shape="circle" on={highlight} className="-inset-x-[3%] -inset-y-[14%] h-[128%] w-[106%] text-copper" />
          </div>

          <div className="field">
            <label htmlFor="f-message">Tell me about it</label>
            <textarea id="f-message" name="message" rows={3} required />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className="btn" onClick={() => setVia('email')} disabled={status === 'sending'}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 3 10 14M21 3l-7 18-4-7-7-4z" />
              </svg>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <button type="submit" className="btn-line" onClick={() => setVia('whatsapp')}>
              <span className="size-[18px]" aria-hidden="true">
                {ICONS.whatsapp}
              </span>
              Send on WhatsApp
            </button>
          </div>
          <p
            className={cx('-mt-3 text-[15px]', status === 'sent' ? 'font-semibold text-olive' : 'text-muted')}
            aria-live="polite"
          >
            {STATUS_TEXT[status]}
          </p>
        </form>
      </div>
    </section>
  )
}
