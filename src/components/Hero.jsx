import { useEffect, useRef, useState } from 'react'
import Button from './Button'
import LaptopMockup from './LaptopMockup'
import { featuredProjects } from '../projects'

const yangonTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Yangon',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
})

function YangonClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <p className="hero-clock" aria-label="Current time in Yangon, Myanmar">
      <span aria-hidden="true">Yangon</span>
      <time dateTime={now.toISOString()}>{yangonTime.format(now)}</time>
    </p>
  )
}

export default function Hero() {
  const sceneRef = useRef(null)

  useEffect(() => {
    const scene = sceneRef.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    function update() {
      frame = 0
      const distance = window.innerHeight * 0.52
      const progress = motion.matches ? 0 : Math.min(1, Math.max(0, window.scrollY / distance))
      const exit = Math.min(1, progress * 1.9)
      scene.style.setProperty('--opening-progress', progress.toFixed(4))
      scene.style.setProperty('--laptop-exit', (exit * exit * (3 - 2 * exit)).toFixed(4))
    }

    function requestUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)
    motion.addEventListener('change', requestUpdate)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      motion.removeEventListener('change', requestUpdate)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section id="home" className="hero" aria-labelledby="hero-title" ref={sceneRef} tabIndex={-1}>
      <div className="hero-opening">
        <div className="shell hero-intro">
          <div className="hero-name">
            <h1 id="hero-title">Thet Zin Kyaw</h1>
          </div>
          <div className="hero-caption">
            <div className="hero-links">
              <YangonClock />
              <nav className="hero-links-nav" aria-label="External links">
                <a href="#demos">Demos</a>
                <a href="https://github.com/kyiithelord" target="_blank" rel="noopener noreferrer">
                  GitHub <span className="arrow" aria-hidden="true">↗</span>
                </a>
              </nav>
            </div>
            <p className="hero-summary">I build web apps, Odoo integrations, and 3D tools.</p>
            <div className="hero-actions">
              <Button href="#contact" arrow="↓">Get in touch</Button>
              <a className="button hero-x-link" href="https://x.com/kyithelord?s=11" target="_blank" rel="noopener noreferrer">
                <span aria-hidden="true">𝕏</span><span className="sr-only">X: </span>@kyithelord
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-art-track" aria-hidden="true">
        <div className="hero-art">
          <div className="hero-artwork">
            {featuredProjects.map((project) => (
              <div className="hero-window" data-project={project.id} key={project.id}>
                <img src={project.image} alt="" decoding="async" />
              </div>
            ))}
            <div className="hero-tile hero-tile--web">
              <div className="hero-glyph hero-glyph--keys"><span /><span /><span /><span /></div>
            </div>
            <div className="hero-tile hero-tile--interactive">
              <div className="hero-glyph hero-glyph--cube"><span /><span /><span /></div>
            </div>
            <div className="hero-tile hero-tile--integrations">
              <div className="hero-glyph hero-glyph--alert"><span /><span /><span /></div>
            </div>
            <LaptopMockup />
          </div>
        </div>
      </div>

      <section className="hero-note" id="approach" aria-labelledby="approach-title" tabIndex={-1}>
        <div className="shell">
          <div className="hero-note-copy">
            <h2 id="approach-title">I build apps people can <strong>put to work.</strong></h2>
            <p>From a typing practice site to integrations that send business updates where teams already work.</p>
            <Button href="#work" arrow="↓">Selected work</Button>
          </div>
        </div>
      </section>
    </section>
  )
}
