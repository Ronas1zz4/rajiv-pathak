import { scrollToSection } from '../lib/scroll'

const links = [
  { id: 'portfolio', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]

export function Footer() {
  return (
    <footer className="relative px-[clamp(20px,6vw,96px)] pt-16 pb-12">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-8 border-t border-line pt-10">
        <div>
          <p lang="ne" className="-rotate-2 hand text-[34px] text-clay">
            धन्यवाद
          </p>
          <p className="mt-1 text-[16px] text-muted">Thank you for looking.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[16px]">
          {links.map((l) => (
            <button
              key={l.id}
              type="button"
              className="cursor-pointer text-body transition-colors hover:text-clay"
              onClick={() => scrollToSection(l.id)}
            >
              {l.label}
            </button>
          ))}
          <button
            type="button"
            className="cursor-pointer font-semibold text-strong transition-colors hover:text-clay"
            onClick={() => scrollToSection('hero')}
          >
            Back to top
          </button>
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-[1280px] text-[14px] text-muted">
        © {new Date().getFullYear()} Rajiv Pathak. Photographs and films may not be reused without permission.
      </p>
    </footer>
  )
}
