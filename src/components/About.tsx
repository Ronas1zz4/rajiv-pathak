import { useEffect, useRef, useState } from 'react'
import aboutImage from '../assets/about.jpg'
import { aboutParagraphs, aboutTags } from '../data/content'
import { useInView } from '../hooks/useInView'
import { useSiteReady } from '../hooks/useSiteReady'
import { cx } from '../lib/cx'
import { getScrollDirection } from '../lib/scroll'
import { Reveal } from './ui/Reveal'

const CURSOR = '<span class="tw-cursor">|</span>'

/** Types text into `el` character by character with natural pauses. */
function useTypewriter() {
  const timers = useRef(new Map<HTMLElement, number>())
  const lockedHeights = useRef(new Map<HTMLElement, number>())

  const stop = (el: HTMLElement) => {
    const id = timers.current.get(el)
    if (id !== undefined) clearTimeout(id)
    timers.current.delete(el)
  }

  const type = (el: HTMLElement, text: string, delay: number) => {
    stop(el)
    // Reserve the final height up front so the layout doesn't shift while typing.
    if (!lockedHeights.current.has(el)) {
      el.textContent = text
      lockedHeights.current.set(el, el.offsetHeight)
      el.textContent = ''
    }
    el.style.height = `${lockedHeights.current.get(el)}px`
    el.innerHTML = CURSOR

    const chars = [...text]
    let i = 0
    const tick = () => {
      el.textContent = chars.slice(0, i).join('')
      el.insertAdjacentHTML('beforeend', CURSOR)
      i++
      if (i <= chars.length) {
        const c = chars[i - 1] ?? ''
        let wait = 14 + Math.random() * 22
        if (c === ' ') wait += 10
        else if (c === ',' || c === '—') wait += 120
        else if (c === '.') wait += 220
        timers.current.set(el, window.setTimeout(tick, wait))
      } else {
        el.textContent = text
        el.style.height = ''
        timers.current.delete(el)
      }
    }
    timers.current.set(el, window.setTimeout(tick, delay))
  }

  const clear = (el: HTMLElement) => {
    stop(el)
    el.innerHTML = ''
  }

  useEffect(() => {
    const map = timers.current
    return () => map.forEach((id) => clearTimeout(id))
  }, [])

  return { type, clear }
}

export function About() {
  const ready = useSiteReady()
  const [imgRef, imgInView] = useInView<HTMLDivElement>({ threshold: 0.1, rootMargin: '0px' })
  const titleRef = useRef<HTMLDivElement>(null)
  const paraRefs = useRef<(HTMLParagraphElement | null)[]>([])
  const [revealed, setRevealed] = useState(false)
  const [dividerIn, setDividerIn] = useState(false)
  const { type, clear } = useTypewriter()

  // Title + label: clip-path reveal, reversed when scrolling back up past it.
  // The wrapper is observed (not the clipped heading) because IntersectionObserver
  // treats a target clipped to zero height as never intersecting.
  useEffect(() => {
    const title = titleRef.current
    if (!ready || !title) return
    let dividerTimer = 0
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRevealed(true)
          dividerTimer = window.setTimeout(() => setDividerIn(true), 650)
        } else if (getScrollDirection() === 'up') {
          clearTimeout(dividerTimer)
          setRevealed(false)
          setDividerIn(false)
        }
      },
      { threshold: 0.3 },
    )
    obs.observe(title)
    return () => {
      obs.disconnect()
      clearTimeout(dividerTimer)
    }
  }, [ready])

  // Paragraphs: typewriter on enter, cleared when scrolling back up.
  useEffect(() => {
    const els = paraRefs.current.filter((p): p is HTMLParagraphElement => !!p)
    if (!ready || !els.length) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const el = e.target as HTMLParagraphElement
          const idx = els.indexOf(el)
          if (e.isIntersecting) type(el, aboutParagraphs[idx], idx * 380)
          else if (getScrollDirection() === 'up') clear(el)
        })
      },
      { threshold: 0.1 },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [ready])

  return (
    <section id="about" className="overflow-hidden bg-dark p-0">
      <div className="about-grid">
        <div className="about-img-col" ref={imgRef}>
          <div
            className={cx('about-img-inner', imgInView && 'go')}
            style={{ backgroundImage: `url(${aboutImage})` }}
            role="img"
            aria-label="Rajiv Pathak"
          />
          <div className={cx('about-img-wipe', imgInView && 'go')} />
          <div className="about-img-fade" />
          <div className="about-img-grain" />
        </div>

        <div className="about-text-col">
          <div ref={titleRef}>
            <div className={cx('about-label', revealed && 'revealed')}>About Me</div>
            <h2 className={cx('about-heading', revealed && 'revealed')}>Crafting Stories Through Light &amp; Frame</h2>
          </div>
          <div className={cx('about-divider', dividerIn && 'go')} />
          <div className="about-body">
            {aboutParagraphs.map((_, i) => (
              <p
                key={i}
                ref={(el) => {
                  paraRefs.current[i] = el
                }}
                aria-hidden="true"
              />
            ))}
            <div className="sr-only">
              {aboutParagraphs.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </div>
          </div>
          <div className="about-tags">
            {aboutTags.map((tag, i) => (
              <Reveal key={tag} as="span" variant="fu" delay={i + 1} className="tag">
                {tag}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
