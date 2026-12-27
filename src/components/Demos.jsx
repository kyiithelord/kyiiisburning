import { useState } from 'react'
import Button from './Button'
import { projects } from '../projects'

const filters = ['All', 'Odoo', 'Web apps', 'Interactive 3D', 'Websites']

export default function Demos() {
  const [filter, setFilter] = useState(filters[0])
  const demos = projects.filter((project) => project.demo && project.image)
  const visible = filter === filters[0] ? demos : demos.filter((project) => project.category === filter)

  return (
    <section className="demos" aria-labelledby="demos-title">
      <div className="shell demos-top">
        <a className="demos-brand" href="#home">Thet Zin Kyaw</a>
        <nav className="demos-nav" aria-label="Main">
          <a href="#demos" aria-current="page">Demos</a>
          <a href="https://github.com/kyiithelord" target="_blank" rel="noopener noreferrer">
            GitHub <span className="arrow" aria-hidden="true">↗</span>
          </a>
          <a href="https://x.com/kyithelord?s=11" target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">𝕏</span><span className="sr-only">X: </span>@kyithelord
          </a>
        </nav>
      </div>

      <div className="shell demos-head">
        <h1 id="demos-title" className="demos-title">Demos</h1>
        <p className="demos-note">Every project with a live demo, in one place. Open the app, or dig into the source.</p>
      </div>

      <div className="shell demos-toolbar">
        <div className="demos-filters" role="group" aria-label="Filter demos by category">
          {filters.map((label) => (
            <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}>
              {label}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{visible.length} demos shown</p>
      </div>

      <div className="shell demos-grid">
        {visible.map((project) => (
          <article className="demo-card" key={project.id}>
            <a
              className="demo-media"
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live demo (opens in a new tab)`}
            >
              <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
              <span className="demo-live" aria-hidden="true">Live <span className="arrow">↗</span></span>
            </a>
            <div className="demo-body">
              <h2 className="demo-title">
                <a href={project.demo} target="_blank" rel="noopener noreferrer">{project.title}</a>
              </h2>
              <p className="demo-desc">{project.description}</p>
              <div className="demo-foot">
                <span className="demo-cat">{project.category}</span>
                <span className="demo-links">
                  <a className="demo-btn demo-btn--primary" href={project.demo} target="_blank" rel="noopener noreferrer">
                    {project.demoLabel || 'Live demo'} <span className="arrow" aria-hidden="true">↗</span>
                  </a>
                  {project.source && (
                    <a className="demo-btn" href={project.source} target="_blank" rel="noopener noreferrer">
                      Repo <span className="arrow" aria-hidden="true">↗</span>
                    </a>
                  )}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="shell demos-back">
        <Button href="#home" arrow="←">Back to portfolio</Button>
      </div>
    </section>
  )
}
