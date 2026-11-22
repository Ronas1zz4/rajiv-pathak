interface SplitWordsProps {
  text: string
  active: boolean
  /** Extra delay before the first word, in ms. */
  baseDelay?: number
  /** Render as one masked line instead of per word. */
  whole?: boolean
}

/** Masked word-by-word rise animation. */
export function SplitWords({ text, active, baseDelay = 0, whole = false }: SplitWordsProps) {
  const words = whole ? [text] : text.trim().split(/\s+/)
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className="sw">
            <span className={active ? 'si up' : 'si'} style={{ transitionDelay: `${baseDelay + i * 75 + 100}ms` }}>
              {word}
            </span>
          </span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </>
  )
}
