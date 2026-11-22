import { useEffect, useState } from 'react'
import { stats } from '../data/content'
import { useInView } from '../hooks/useInView'
import { Reveal } from './ui/Reveal'

function Counter({ target }: { target: number }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.5, rootMargin: '0px' })
  const [value, setValue] = useState(0)
  const suffix = target >= 60 ? '+' : ''

  useEffect(() => {
    if (!inView) return
    const t0 = performance.now()
    let frame = 0
    const step = (now: number) => {
      const p = Math.min((now - t0) / 1200, 1)
      setValue(Math.floor(p * target))
      if (p < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [inView, target])

  return (
    <div ref={ref} className="font-display text-[64px] leading-none text-gold">
      {inView ? `${value}${suffix}` : 0}
    </div>
  )
}

export function Stats() {
  return (
    <div id="stats" className="border-y border-line bg-dark2 p-[60px] max-md:px-6 max-md:py-[50px]">
      <div className="grid grid-cols-4 gap-10 text-center">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i ? i * 2 : undefined}>
            <Counter target={s.target} />
            <div className="mt-1.5 text-[11px] tracking-[3px] text-muted uppercase">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
