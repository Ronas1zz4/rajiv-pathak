import { LazyImg } from './ui/Photo'
import { useEffect, useState, type MouseEvent, type ReactNode } from 'react'
import gearBackground from '../assets/gear-bg.webp'
import { skillGroups, type SkillGroup } from '../data/content'
import { SectionTitle } from './ui/SectionTitle'

/**
 * Hover effects only switch on after real mouse movement, so a card doesn't
 * light up just because it scrolled under a stationary cursor.
 */
function useMouseReady() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const on = () => setReady(true)
    const off = () => setReady(false)
    document.addEventListener('mousemove', on)
    window.addEventListener('scroll', off, { passive: true })
    return () => {
      document.removeEventListener('mousemove', on)
      window.removeEventListener('scroll', off)
    }
  }, [])
  return ready
}

// One line icon per craft, in the same stroke style as the logo.
const ICONS: ReactNode[] = [
  // stills camera
  <svg key="p" viewBox="0 0 32 32">
    <path d="M4 11h5l2-3h10l2 3h5v14H4z" />
    <circle cx="16" cy="17.5" r="5" />
  </svg>,
  // cine camera
  <svg key="c" viewBox="0 0 32 32">
    <circle cx="9" cy="8" r="4" />
    <circle cx="18" cy="8" r="4" />
    <path d="M4 14h18v12H4zM22 18l6-3v10l-6-3" />
  </svg>,
  // timeline / cut
  <svg key="e" viewBox="0 0 32 32">
    <path d="M4 8h24M4 16h24M4 24h24" strokeOpacity=".45" />
    <path d="M7 5v6M15 13v6M21 21v6M24 5v6" />
  </svg>,
]

function DisciplineCard({ group, index, mouseReady }: { group: SkillGroup; index: number; mouseReady: boolean }) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!mouseReady) return
    const card = e.currentTarget
    const r = card.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    card.classList.add('tilting')
    card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(12px)`
  }
  const onLeave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.classList.remove('tilting')
    e.currentTarget.style.transform = ''
  }

  return (
    <div
      className="skill-card"
      data-deva={group.nepali}
      data-mready={mouseReady ? '' : undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="skill-top">
        <span className="skill-icon" aria-hidden="true">
          {ICONS[index % ICONS.length]}
        </span>
        <span className="skill-num" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3>{group.title}</h3>
      <p className="skill-line">{group.line}</p>
      <ul className="skill-tags" aria-label={`${group.title} covers`}>
        {group.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </div>
  )
}

/** Craft — the three disciplines, over a photograph of the kit. */
export function Craft() {
  const mouseReady = useMouseReady()
  return (
    <section id="craft" className="table-section overflow-hidden">
      <LazyImg src={gearBackground} alt="" className="gear-bg" width={1280} height={960} />
      <div className="gear-bg-scrim" />
      <div className="relative z-1 mx-auto max-w-[1280px]">
        <SectionTitle title="Three crafts, one eye" nepali="शिल्प">
          Most projects need all three. Having the same person shoot, light and cut keeps the look consistent from the
          first frame to the final grade.
        </SectionTitle>
        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <DisciplineCard key={group.title} group={group} index={i} mouseReady={mouseReady} />
          ))}
        </div>
      </div>
    </section>
  )
}
