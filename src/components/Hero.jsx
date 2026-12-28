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
      <span className="hero-clock-place" aria-hidden="true"><i className="hero-available-dot" />Yangon</span>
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

    /* Gentle pointer tilt on the artwork (Leon-style), fine pointers only */
    const finePointer = window.matchMedia('(pointer: fine)')

    function onPointerMove(event) {
      if (motion.matches || !finePointer.matches) return
      const rect = scene.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      scene.style.setProperty('--tilt-x', `${(x * 4).toFixed(2)}deg`)
      scene.style.setProperty('--tilt-y', `${(-y * 3).toFixed(2)}deg`)
    }

    scene.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      motion.removeEventListener('change', requestUpdate)
      scene.removeEventListener('pointermove', onPointerMove)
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
                <button
                  type="button"
                  className="hero-kbd"
                  onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
                  aria-label="Open command palette (Control or Command K)"
                >
                  <kbd>⌘K</kbd>
                </button>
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
                <span aria-hidden="true">𝕏</span><span className="sr-only">X: @kyithelord</span>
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
              <div className="hero-glyph">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                  <line x1="14" y1="4" x2="10" y2="20" />
                </svg>
              </div>
            </div>
            <div className="hero-tile hero-tile--interactive">
              <div className="hero-glyph">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="4 17 10 11 4 5" />
                  <line x1="12" y1="19" x2="20" y2="19" />
                </svg>
              </div>
            </div>
            <div className="hero-tile hero-tile--integrations">
              <div className="hero-glyph">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="6" y1="3" x2="6" y2="15" />
                  <circle cx="18" cy="6" r="3" />
                  <circle cx="6" cy="18" r="3" />
                  <path d="M18 9a9 9 0 0 1-9 9" />
                </svg>
              </div>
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
