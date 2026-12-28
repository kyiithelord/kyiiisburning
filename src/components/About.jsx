import { useState } from 'react'
import Button from './Button'
import { projects } from '../projects'

const reelProjects = projects.filter((project) => project.image)

export default function About() {
  const [paused, setPaused] = useState(false)

  return (
    <section id="about" className="section about" aria-labelledby="about-title" tabIndex={-1}>
      {/* Leon Lin demos-head pattern: huge title left, copy + black pill button right, bottom-aligned */}
      <div className="shell about-head">
        <h2 id="about-title" className="about-title"><span className="section-number section-number--block" aria-hidden="true">03</span>Demos<span>.</span></h2>
        <div className="about-copy">
          <Button href="#demos" newTab>Visit my Demos</Button>
        </div>
      </div>

      {/* Leon Lin demos reel: grayscale stills marquee, edge to edge, with a pause toggle */}
      <div className="about-reel" data-paused={paused}>
        <div className="about-reel-track">
          {[false, true].map((hidden) => (
            <ul className="about-reel-set" key={String(hidden)} aria-hidden={hidden || undefined}>
              {reelProjects.map((project) => (
                <li key={project.id}>
                  <a
                    className="about-still"
                    href={project.demo ?? '#work'}
                    target={project.demo ? '_blank' : undefined}
                    rel={project.demo ? 'noopener noreferrer' : undefined}
                    tabIndex={hidden ? -1 : undefined}
                    aria-label={hidden ? undefined : `${project.title} live demo`}
                  >
                    <img src={project.image} alt="" loading="eager" decoding="async" />
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
        <button
          className="about-reel-toggle"
          type="button"
          aria-pressed={paused}
          aria-label={paused ? 'Play scrolling project previews' : 'Pause scrolling project previews'}
          onClick={() => setPaused((value) => !value)}
        >
          <span className="about-reel-toggle-icon" data-paused={paused} aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
