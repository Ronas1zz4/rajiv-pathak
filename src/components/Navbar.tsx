import { useEffect, useRef, useState } from 'react'
import { navLinks } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'
import { cx } from '../lib/cx'
import { NAVIGATE_EVENT, scrollToSection } from '../lib/scroll'
import { Grease } from './ui/Grease'
import { LogoMark } from './ui/Logo'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)
  const active = useActiveSection()

  // Background + scroll progress, written once per frame at most.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(y > 50)
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const close = () => setOpen(false)
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    window.addEventListener(NAVIGATE_EVENT, close)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener(NAVIGATE_EVENT, close)
    }
  }, [])

  // Mobile menu: lock page scroll, close on Escape or when resizing to desktop.
  useEffect(() => {
    if (!open) return
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(width >= 48rem)')
    const onMq = () => mq.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      document.documentElement.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  return (
    <>
      <nav
        className={cx(
          'fixed top-0 z-[999] flex w-full items-center justify-between border-b px-[clamp(20px,6vw,96px)] py-4 transition-[background-color,border-color,backdrop-filter] duration-500',
          scrolled || open ? 'border-line bg-page/90 backdrop-blur-md' : 'border-transparent bg-transparent',
        )}
      >
        <button
          type="button"
          className="logo-btn relative z-10 cursor-pointer text-strong"
          onClick={() => scrollToSection('hero')}
          aria-label="Rajiv Pathak — back to top"
        >
          <LogoMark className="h-10 w-auto" />
        </button>

        {/* Desktop links */}
        <ul className="flex gap-8 max-md:hidden">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                aria-current={active === link.id ? 'true' : undefined}
                className={cx(
                  'relative cursor-pointer py-1 text-[16px] transition-colors duration-300 hover:text-strong',
                  active === link.id ? 'font-semibold text-strong' : 'text-muted',
                )}
                onClick={() => scrollToSection(link.id)}
              >
                {link.label}
                <Grease shape="underline" on={active === link.id} className="-bottom-1 left-0 h-2.5 w-full text-clay" />
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile toggle (morphs into a close icon) */}
        <button
          type="button"
          className="relative z-10 hidden size-8 cursor-pointer items-center justify-center max-md:flex"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span
            className={cx(
              'absolute h-0.5 w-6 bg-strong transition-transform duration-300',
              open ? 'rotate-45' : '-translate-y-[7px]',
            )}
          />
          <span className={cx('absolute h-0.5 w-6 bg-strong transition-opacity duration-200', open && 'opacity-0')} />
          <span
            className={cx(
              'absolute h-0.5 w-6 bg-strong transition-transform duration-300',
              open ? '-rotate-45' : 'translate-y-[7px]',
            )}
          />
        </button>

        {/* Scroll progress */}
        <div
          ref={progressRef}
          className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-clay"
          aria-hidden="true"
        />
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cx(
          'fixed inset-0 z-[998] flex flex-col justify-center bg-page px-8 transition-[opacity,visibility] duration-500 md:hidden',
          open ? 'visible opacity-100' : 'invisible opacity-0',
        )}
        aria-hidden={!open}
      >
        <ul className="flex flex-col gap-2">
          {navLinks.map((link, i) => (
            <li
              key={link.id}
              className={cx(
                'transition-[opacity,transform] duration-500 ease-cine',
                open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
              )}
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}
            >
              <button
                type="button"
                tabIndex={open ? 0 : -1}
                className={cx(
                  'flex w-full cursor-pointer items-baseline gap-4 py-2 text-left font-display text-[46px] leading-none font-semibold',
                  active === link.id ? 'text-clay' : 'text-strong',
                )}
                onClick={() => scrollToSection(link.id)}
              >
                {link.label}
                <span lang="ne" className="hand text-[22px] font-normal text-muted" aria-hidden="true">
                  {link.nepali}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-[16px] text-muted">Based in Kathmandu, working worldwide.</p>
      </div>
    </>
  )
}
