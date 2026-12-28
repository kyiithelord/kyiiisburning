/**
 * @copyright 2024 kyiithelord
 * @license Apache-2.0
 */

import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import Demos from './components/Demos'
import Hero from './components/Hero'
import Work from './components/Work'
import Services from './components/Services'
import About from './components/About'
import Recognition from './components/Recognition'
import ShowcaseBand from './components/ShowcaseBand'
import Skills from './components/Skills'
import Contact from './components/Contact'
import CommandPalette from './components/CommandPalette'
import Footer from './components/Footer'
import GitHubBar from './components/GitHubBar'

export default function App() {
  const [isDemos, setIsDemos] = useState(() => window.location.hash === '#demos')
  const lenisRef = useRef(null)

  /* Lenis smooth scrolling (Leon-style), skipped for reduced-motion visitors */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const lenis = new Lenis({ duration: 1.15, anchors: true })
    lenisRef.current = lenis
    window.lenis = lenis
    let raf
    function loop(time) {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      lenisRef.current = null
      delete window.lenis
    }
  }, [])

  useEffect(() => {
    function onHashChange() {
      const demos = window.location.hash === '#demos'
      setIsDemos(demos)
      document.title = demos ? 'Demos | Thet Zin Kyaw' : 'Thet Zin Kyaw | Full-stack Developer'
      if (demos) {
        if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true })
        else window.scrollTo({ top: 0, behavior: 'instant' })
        return
      }
      /* Deferred so the home page has mounted when coming back from /demos */
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const section = document.getElementById(window.location.hash.slice(1))
        if (lenisRef.current && section) lenisRef.current.scrollTo(section, { immediate: true })
        else if (section) section.scrollIntoView({ behavior: 'instant' })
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
        <CommandPalette />
        <Footer />
      </>
    )
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <main id="main" tabIndex={-1}>
        <Hero />
        <GitHubBar />
        <ShowcaseBand />
        <Work />
        <Services />
        <About />
        <Skills />
        <Recognition />
        <Contact />
      </main>
      <CommandPalette />
      <Footer />
    </>
  )
}
