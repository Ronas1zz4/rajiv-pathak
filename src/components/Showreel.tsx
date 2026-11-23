import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { showreel } from '../data/content'
import { cx } from '../lib/cx'
import { SectionTitle } from './ui/SectionTitle'

function Sprockets({ side, count }: { side: 'left' | 'right'; count: number }) {
  return (
    <div className={cx('reel-sprockets', side)} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="sprocket" />
      ))}
    </div>
  )
}

/** Turns a YouTube / Vimeo link into an autoplaying embed URL; other URLs are treated as video files. */
function toEmbed(url: string): { kind: 'iframe' | 'video'; src: string } {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/)
  if (yt) return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0` }
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vimeo) return { kind: 'iframe', src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1` }
  return { kind: 'video', src: url }
}

/** Formats elapsed frames (24fps) as an SMPTE-style timecode. */
const timecode = (frames: number) => {
  const f = frames % 24
  const totalS = Math.floor(frames / 24)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `TC ${pad(Math.floor(totalS / 3600))}:${pad(Math.floor(totalS / 60) % 60)}:${pad(totalS % 60)}:${pad(f)}`
}

export function Showreel() {
  const sectionRef = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const tcRef = useRef<HTMLDivElement>(null)
  const tcTimer = useRef(0)
  const [sprocketCount, setSprocketCount] = useState(18)
  const [fullscreen, setFullscreen] = useState(false)
  const [offscreen, setOffscreen] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [comingSoon, setComingSoon] = useState(false)

  // One sprocket hole per ~38px of frame height.
  useLayoutEffect(() => {
    const el = frameRef.current
    if (!el) return
    const measure = () => setSprocketCount(Math.ceil(el.offsetHeight / 38) || 18)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Pause the looping film strip while the section is off screen.
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => setOffscreen(!e.isIntersecting))
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === frameRef.current)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  useEffect(() => {
    if (!comingSoon) return
    const id = window.setTimeout(() => setComingSoon(false), 2600)
    return () => clearTimeout(id)
  }, [comingSoon])

  useEffect(() => () => clearInterval(tcTimer.current), [])

  // Run the timecode at 24fps while the play button is hovered/focused.
  const startTimecode = () => {
    if (tcTimer.current) return
    const t0 = performance.now()
    tcTimer.current = window.setInterval(() => {
      if (tcRef.current) tcRef.current.textContent = timecode(Math.floor(((performance.now() - t0) / 1000) * 24))
    }, 1000 / 24)
  }
  const stopTimecode = () => {
    clearInterval(tcTimer.current)
    tcTimer.current = 0
    if (tcRef.current) tcRef.current.textContent = timecode(0)
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) frameRef.current?.requestFullscreen().catch(() => {})
    else document.exitFullscreen()
  }

  const play = () => {
    if (!showreel.videoUrl) return setComingSoon(true)
    stopTimecode()
    setPlaying(true)
  }

  const embed = showreel.videoUrl ? toEmbed(showreel.videoUrl) : null

  return (
    <section id="showreel" ref={sectionRef} className={cx('table-section', offscreen && 'is-offscreen')}>
      <div className="relative z-1 mx-auto max-w-[1280px]">
        <SectionTitle title="The showreel" nepali="चलचित्र">
          Four and a half minutes of recent films, commercials and documentaries — best with sound on.
        </SectionTitle>

        <div>
          <div className="reel-wrap">
            <div ref={frameRef} className={cx('reel-frame-outer', fullscreen && 'is-fs')}>
              <Sprockets side="left" count={sprocketCount} />
              <Sprockets side="right" count={sprocketCount} />
              <div className={cx('reel-box', playing && 'is-playing')}>
                {playing && embed ? (
                  embed.kind === 'iframe' ? (
                    <iframe
                      className="reel-media"
                      src={embed.src}
                      title={showreel.title}
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <video className="reel-media" src={embed.src} controls autoPlay playsInline />
                  )
                ) : (
                  <>
                    <div className="reel-grain" />
                    <div className="reel-vignette" />
                    <button
                      type="button"
                      className="reel-play"
                      onClick={play}
                      onMouseEnter={startTimecode}
                      onMouseLeave={stopTimecode}
                      onFocus={startTimecode}
                      onBlur={stopTimecode}
                      aria-label={showreel.videoUrl ? `Play ${showreel.title}` : 'Showreel coming soon'}
                    >
                      <span className="play-rings">
                        <span className="p-ring" />
                        <span className="p-ring" />
                        <span className="p-ring" />
                        <span className="play-core">▶</span>
                      </span>
                      <span className="reel-label">
                        <span className={cx('reel-label-text', comingSoon && 'out')}>{showreel.title}</span>
                        <span className={cx('reel-label-text alt', comingSoon && 'in')} aria-live="polite">
                          {comingSoon ? 'Full reel coming soon' : ''}
                        </span>
                      </span>
                    </button>
                    <div className="reel-tc" ref={tcRef}>
                      {timecode(0)}
                    </div>
                    <div className="reel-duration">{showreel.duration}</div>
                  </>
                )}
                <button
                  type="button"
                  className="reel-fs-btn"
                  title={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                  aria-label={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleFullscreen()
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path
                      d={
                        fullscreen ? 'M6 1H1v5M10 6V1h5M10 15h5v-5M1 10v5h5' : 'M1 6V1h5M10 1h5v5M15 10v5h-5M6 15H1v-5'
                      }
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
