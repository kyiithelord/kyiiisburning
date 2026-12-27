/**
 * @copyright 2024 kyiithelord
 * @license Apache-2.0
 */

import { useEffect, useState } from 'react'
import Demos from './components/Demos'
import Hero from './components/Hero'
import Work from './components/Work'
import Services from './components/Services'
import About from './components/About'
import ShowcaseBand from './components/ShowcaseBand'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [isDemos, setIsDemos] = useState(() => window.location.hash === '#demos')

  useEffect(() => {
    function onHashChange() {
      const demos = window.location.hash === '#demos'
      setIsDemos(demos)
      document.title = demos ? 'Demos | Thet Zin Kyaw' : 'Thet Zin Kyaw | Full-stack Developer'
      if (demos) {
        window.scrollTo({ top: 0, behavior: 'instant' })
        return
      }
      /* Deferred so the home page has mounted when coming back from /demos */
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const section = document.getElementById(window.location.hash.slice(1))
        if (section) section.scrollIntoView({ behavior: 'instant' })
        else window.scrollTo({ top: 0, behavior: 'instant' })
      }))
    }

    onHashChange()
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  if (isDemos) {
    return (
      <>
        <a className="skip-link" href="#demos-main">Skip to content</a>
        <main id="demos-main" tabIndex={-1}>
          <Demos />
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <main id="main" tabIndex={-1}>
        <Hero />
        <ShowcaseBand />
        <Work />
        <Services />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
