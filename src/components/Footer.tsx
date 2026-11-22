import { scrollToSection } from '../lib/scroll'

const links = [
  { id: 'hero', label: 'Home' },
  { id: 'portfolio', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

export function Footer() {
  return (
    <footer className="flex items-center justify-between border-t border-line bg-dark px-[60px] py-10 max-md:flex-col max-md:gap-4 max-md:px-6 max-md:text-center">
      <button
        type="button"
        className="cursor-pointer font-display text-2xl tracking-[3px] text-gold"
        onClick={() => scrollToSection('hero')}
      >
        Rajiv Pathak
      </button>
      <div className="text-xs font-light text-muted">
        © {new Date().getFullYear()} Rajiv Pathak. All rights reserved.
      </div>
      <div className="flex gap-5">
        {links.map((l) => (
          <button
            key={l.id}
            type="button"
            className="cursor-pointer text-xs font-light tracking-[1px] text-muted transition-colors duration-300 hover:text-gold"
            onClick={() => scrollToSection(l.id)}
          >
            {l.label}
          </button>
        ))}
      </div>
    </footer>
  )
}
