import { useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Craft } from './components/Craft'
import { Footer } from './components/Footer'
import { Hero } from './components/hero/Hero'
import { Navbar } from './components/Navbar'
import { Portfolio } from './components/portfolio/Portfolio'
import { Record } from './components/Record'
import { Services } from './components/Services'
import { Showreel } from './components/Showreel'
import { TitleCard } from './components/TitleCard'
import { Voices } from './components/Voices'
import { GreaseDefs } from './components/ui/Grease'
import { ScrollDial } from './components/ui/ScrollDial'
import { useScrollReveal } from './hooks/useScrollReveal'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function App() {
  const [showCard, setShowCard] = useState(() => !prefersReducedMotion())
  // The hero's entrance plays once the title card lifts.
  const [heroPlaying, setHeroPlaying] = useState(!showCard)
  useScrollReveal()

  return (
    <>
      <GreaseDefs />
      <ScrollDial />
      {showCard && <TitleCard onReveal={() => setHeroPlaying(true)} onDone={() => setShowCard(false)} />}
      <a href="#about" className="btn fixed top-3 left-3 z-[1000] -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero playing={heroPlaying} />
        <About />
        <Portfolio />
        <Showreel />
        <Services />
        <Craft />
        <Record />
        <Voices />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
