import { useState } from 'react'
import { About } from './components/About'
import { Awards } from './components/Awards'
import { Clients } from './components/Clients'
import { Contact } from './components/Contact'
import { Equipment } from './components/Equipment'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/hero/Hero'
import { CinemaTransition } from './components/intro/CinemaTransition'
import { Loader } from './components/intro/Loader'
import { Navbar } from './components/Navbar'
import { Portfolio } from './components/portfolio/Portfolio'
import { Process } from './components/Process'
import { Services } from './components/Services'
import { Showreel } from './components/Showreel'
import { Skills } from './components/Skills'
import { Stats } from './components/Stats'
import { Testimonials } from './components/Testimonials'
import { SiteReadyContext } from './hooks/useSiteReady'

type Stage = 'intro' | 'transition' | 'ready'

export default function App() {
  const [stage, setStage] = useState<Stage>('intro')
  const [loaderGone, setLoaderGone] = useState(false)

  const revealSite = () => {
    setLoaderGone(true)
    document.body.classList.remove('no-scroll')
  }

  return (
    <SiteReadyContext.Provider value={stage === 'ready'}>
      <Loader hidden={loaderGone} onEnter={() => setStage('transition')} />
      {stage === 'transition' && <CinemaTransition onCovered={revealSite} onDone={() => setStage('ready')} />}

      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Services />
        <Portfolio />
        <Showreel />
        <Equipment />
        <Experience />
        <Awards />
        <Clients />
        <Testimonials />
        <Process />
        <Contact />
      </main>
      <Footer />
    </SiteReadyContext.Provider>
  )
}
