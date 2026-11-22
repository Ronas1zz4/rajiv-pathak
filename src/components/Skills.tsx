import { useEffect, useState, type MouseEvent } from 'react'
import { skillGroups, type SkillGroup } from '../data/content'
import { useInView } from '../hooks/useInView'
import { cx } from '../lib/cx'
import { Section } from './ui/Section'
import { SectionHeading } from './ui/SectionHeading'
import { SplitWords } from './ui/SplitWords'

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

function SkillCard({ group, index, mouseReady }: { group: SkillGroup; index: number; mouseReady: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>()

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    if (!inView || !mouseReady) return
    const r = card.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    card.classList.add('tilting')
    card.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(20px) scale(1.02)`
  }

  const onLeave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.classList.remove('tilting')
    e.currentTarget.style.transform = ''
  }

  // The card starts fully clipped, which IntersectionObserver treats as never
  // intersecting, so the unclipped wrapper is observed instead.
  return (
    <div ref={ref}>
      <div
        className={cx('skill-card h-full', inView && 'go')}
        data-d={index + 1}
        data-mready={mouseReady ? '' : undefined}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <div className="skill-card-deco" aria-hidden="true">
          {String(group.skills.length).padStart(2, '0')}
        </div>
        <h3>
          <SplitWords text={group.title} active={inView} baseDelay={350} whole />
        </h3>
        <ul className="skill-list">
          {group.skills.map((skill, i) => (
            <li key={skill.name} data-d={i + 1}>
              <span className="sk-row">{skill.name}</span>
              <div
                className="skill-bar"
                role="meter"
                aria-label={skill.name}
                aria-valuenow={skill.level}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="skill-bar-fill"
                  style={{ width: inView ? `${skill.level}%` : '0%', transitionDelay: `${750 + i * 95}ms` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function Skills() {
  const mouseReady = useMouseReady()
  return (
    <Section id="skills" alt>
      <SectionHeading label="Expertise" title="Craft & Skills" split drawLine />
      <div className="skills-grid">
        {skillGroups.map((group, i) => (
          <SkillCard key={group.title} group={group} index={i} mouseReady={mouseReady} />
        ))}
      </div>
    </Section>
  )
}
