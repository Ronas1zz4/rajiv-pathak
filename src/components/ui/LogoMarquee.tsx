interface LogoMarqueeProps {
  logos: { name: string; logo: string }[]
  label: string
}

/** A slow, endlessly scrolling strip of logos. Pauses on hover/focus. */
export function LogoMarquee({ logos, label }: LogoMarqueeProps) {
  return (
    <div className="marquee" role="region" aria-label={label} tabIndex={0}>
      <ul className="marquee-track">
        {/* The list is rendered twice so the loop is seamless; the copy is hidden from assistive tech. */}
        {[0, 1].map((copy) =>
          logos.map((c) => (
            <li key={`${copy}-${c.name}`} className="marquee-item" aria-hidden={copy === 1 || undefined}>
              <img
                src={c.logo}
                alt={copy === 0 ? c.name : ''}
                title={c.name}
                width={240}
                height={77}
                loading="lazy"
                decoding="async"
              />
            </li>
          )),
        )}
      </ul>
    </div>
  )
}
