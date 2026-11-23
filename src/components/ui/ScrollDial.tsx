import { useEffect, useRef } from 'react'

/**
 * The page's scrollbar, drawn as a camera command dial: a knurled wheel whose
 * ridges roll as you scroll, with a clay index mark. Drag it, or click the
 * track to jump. Only on mouse/trackpad devices — touch keeps its native
 * overlay bar — and the native bar comes back if this never mounts.
 */
export function ScrollDial() {
  const rootRef = useRef<HTMLDivElement>(null)
  const wheelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const wheel = wheelRef.current
    if (!root || !wheel || !window.matchMedia('(pointer: fine)').matches) return
    const html = document.documentElement
    html.classList.add('has-dial')

    const geo = { track: 0, wheel: 0, max: 0 }
    let raf = 0
    const update = () => {
      raf = 0
      const view = window.innerHeight
      const full = html.scrollHeight
      geo.max = Math.max(0, full - view)
      geo.track = root.clientHeight - 16
      geo.wheel = Math.min(geo.track, Math.max(64, (geo.track * view) / full))
      root.toggleAttribute('data-off', geo.max <= 0)
      const y = geo.max ? (window.scrollY / geo.max) * (geo.track - geo.wheel) : 0
      wheel.style.height = `${geo.wheel}px`
      wheel.style.transform = `translateY(${y}px)`
      // Ridges move at half the page speed, opposite way — reads as the wheel turning.
      wheel.style.setProperty('--roll', `${(-window.scrollY * 0.5) % 4000}px`)
    }
    const request = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    const ro = new ResizeObserver(request)
    ro.observe(document.body)

    // Drag the wheel.
    let pointer: number | null = null
    let startY = 0
    let startScroll = 0
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return
      e.preventDefault()
      e.stopPropagation()
      pointer = e.pointerId
      startY = e.clientY
      startScroll = window.scrollY
      wheel.setPointerCapture(pointer)
      root.classList.add('is-dragging')
    }
    const move = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return
      const perPx = geo.max / Math.max(1, geo.track - geo.wheel)
      window.scrollTo({ top: startScroll + (e.clientY - startY) * perPx, behavior: 'instant' })
    }
    const up = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return
      pointer = null
      root.classList.remove('is-dragging')
    }
    // Click the track to jump there.
    const jump = (e: PointerEvent) => {
      if (e.button !== 0) return
      const top = root.getBoundingClientRect().top + 8
      const p = (e.clientY - top - geo.wheel / 2) / Math.max(1, geo.track - geo.wheel)
      window.scrollTo({ top: Math.min(1, Math.max(0, p)) * geo.max, behavior: 'smooth' })
    }
    wheel.addEventListener('pointerdown', down)
    wheel.addEventListener('pointermove', move)
    wheel.addEventListener('pointerup', up)
    wheel.addEventListener('pointercancel', up)
    root.addEventListener('pointerdown', jump)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      ro.disconnect()
      wheel.removeEventListener('pointerdown', down)
      wheel.removeEventListener('pointermove', move)
      wheel.removeEventListener('pointerup', up)
      wheel.removeEventListener('pointercancel', up)
      root.removeEventListener('pointerdown', jump)
      html.classList.remove('has-dial')
    }
  }, [])

  return (
    <div ref={rootRef} className="dial" aria-hidden="true">
      <div className="dial-track" />
      <div ref={wheelRef} className="dial-wheel" />
    </div>
  )
}
