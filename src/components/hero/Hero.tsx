import { useEffect, useRef, useState } from 'react'
import { hero } from '../../data/content'
import { workBySlug } from '../../data/portfolio'
import { cx } from '../../lib/cx'
import { scrollToSection } from '../../lib/scroll'
import { Grease } from '../ui/Grease'
import { Photo } from '../ui/Photo'
import { HeroIris } from './HeroIris'

const ktmTime = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kathmandu', hour: '2-digit', minute: '2-digit' })

/** Live local time in Kathmandu, updated each minute. */
function useKathmanduTime() {
  const [time, setTime] = useState(() => ktmTime.format(new Date()))
  useEffect(() => {
    const tick = () => setTime(ktmTime.format(new Date()))
    let interval = 0
    const timeout = window.setTimeout(
      () => {
        tick()
        interval = window.setInterval(tick, 60_000)
      },
      60_000 - (Date.now() % 60_000),
    )
    return () => {
      clearTimeout(timeout)
      clearInterval(interval)
    }
  }, [])
  return time
}

// Five frames for the strip; the featured frame sits in the middle and gets circled.
const STRIP = ['smoke-bw', 'byd-sealion-launch', 'rally-ride', 'fonepay-araniko', 'byd-reveal'].map(workBySlug)
const PICK = 0

export function Hero({ playing }: { playing: boolean }) {
  const time = useKathmanduTime()
  const [circled, setCircled] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  // The one orchestrated moment: the strip rolls out from its bundle, then the pick gets circled.
  useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => setCircled(true), 2200)
    return () => clearTimeout(id)
  }, [playing])

  return (
    <section ref={sectionRef} id="hero" className={cx('hero', !playing && 'is-waiting')}>
      <div className="hero-glow" aria-hidden="true" />
      <HeroIris sectionRef={sectionRef} />

      {/* Film strip on the light table. It arrives rolled up and unrolls right → left, laid flat behind the roll. */}
      <div className={cx('hero-strip', circled && 'is-landed')}>
        <div className="hero-reveal">
          <button
            type="button"
            className="hero-film strip block w-full cursor-pointer text-left"
            onClick={() => scrollToSection('portfolio')}
            aria-label={`See the work — featured: ${STRIP[PICK].title}`}
          >
            <span className="edge-print top-[-1px] h-[5px] items-end" aria-hidden="true">
              <span>RP 400</span>
              <span>12</span>
              <span>12A</span>
              <span>13</span>
              <span>RP 400</span>
            </span>
            <span className="strip-frames">
              {STRIP.map((f, i) => (
                <span key={f.slug} className="strip-frame">
                  <span className="img" style={{ background: f.color }}>
                    <Photo
                      src={f.thumb}
                      srcSet={`${f.thumb} 400w, ${f.thumb2x} 720w`}
                      sizes="(width < 64rem) 34vw, 16vw"
                      width={400}
                      height={400}
                      eager
                      alt=""
                    />
                  </span>
                  {i === PICK && (
                    <>
                      <Grease
                        shape="circle"
                        on={circled}
                        className="-top-[22%] -left-[12%] h-[144%] w-[124%] text-clay"
                      />
                      <span className="hero-pick-note -bottom-[78px] left-[4%] hand">
                        my pick<span className="max-lg:hidden">: {f.title}</span>
                      </span>
                    </>
                  )}
                </span>
              ))}
            </span>
          </button>
        </div>
        {/* The roll of film still to be laid down: a cylinder lying across the strip, thinning as it unrolls */}
        <span className="hero-roll-track" aria-hidden="true">
          <span className="hero-roll">
            <span className="hero-roll-shade" />
          </span>
        </span>
      </div>

      <div className="hero-intro relative z-3 max-w-[640px]">
        <h1 className="hero-name">
          {hero.firstName}
          <br />
          {hero.lastName}
        </h1>
        <p className="mt-8 max-w-[30ch] font-display text-[clamp(22px,2vw,28px)] leading-[1.3] text-strong">
          Cinematographer, photographer and editor in Kathmandu.
        </p>
        <p className="mt-4 max-w-[46ch] text-[17px] leading-[1.65] text-muted">{hero.statement}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <button type="button" className="btn" onClick={() => scrollToSection('portfolio')}>
            See the work
          </button>
          <button type="button" className="btn-line" onClick={() => scrollToSection('contact')}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
            </svg>
            Contact me
          </button>
        </div>
      </div>

      <div className="hero-foot relative z-3 mt-auto flex flex-wrap justify-between gap-4 pt-16 text-[15px] text-muted">
        <span className="flex items-center gap-2.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-clay opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-clay" />
          </span>
          Taking on projects globally
        </span>
        <span>
          It's <time className="text-strong">{time}</time> in Kathmandu
        </span>
      </div>
    </section>
  )
}
