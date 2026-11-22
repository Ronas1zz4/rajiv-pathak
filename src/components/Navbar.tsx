import { useEffect, useState } from 'react'
import { navLinks } from '../data/content'
import { cx } from '../lib/cx'
import { NAVIGATE_EVENT, scrollToSection } from '../lib/scroll'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    const close = () => setOpen(false)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener(NAVIGATE_EVENT, close)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener(NAVIGATE_EVENT, close)
    }
  }, [])

  return (
    <nav
      className={cx(
        'fixed top-0 z-[999] flex w-full items-center justify-between px-[60px] py-[18px] transition-all duration-400 max-md:px-6',
        scrolled && 'border-b border-line bg-[rgba(10,10,10,.95)] backdrop-blur-[10px]',
      )}
    >
      <button
        type="button"
        className="cursor-pointer font-display text-[26px] tracking-[3px] text-gold"
        onClick={() => scrollToSection('hero')}
      >
        RP
      </button>

      <ul
        className={cx(
          'flex gap-[30px]',
          !open && 'max-md:hidden',
          open &&
            'max-md:absolute max-md:top-[60px] max-md:right-0 max-md:left-0 max-md:flex max-md:flex-col max-md:gap-5 max-md:border-b max-md:border-line max-md:bg-[rgba(10,10,10,.98)] max-md:p-6',
        )}
      >
        {navLinks.map((link) => (
          <li key={link.id}>
            <button
              type="button"
              className="cursor-pointer text-xs tracking-[2px] text-muted uppercase transition-colors duration-300 hover:text-gold"
              onClick={() => scrollToSection(link.id)}
            >
              {link.label}
            </button>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="hidden cursor-pointer flex-col gap-[5px] max-md:flex"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="h-0.5 w-6 bg-gold" />
        <span className="h-0.5 w-6 bg-gold" />
        <span className="h-0.5 w-6 bg-gold" />
      </button>
    </nav>
  )
}
