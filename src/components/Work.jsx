import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Button from './Button'
import CaseVideo from './CaseVideo'
import ProjectCard from './ProjectCard'
import { featuredProjects, projects } from '../projects'

const filters = ['All work', 'Odoo', 'Web apps', 'Interactive 3D', 'Websites']

export default function Work() {
  const [filter, setFilter] = useState(filters[0])
  const [selection, setSelection] = useState(null)
  const dialogRef = useRef(null)
  const visibleProjects = filter === filters[0] ? projects : projects.filter(({ category }) => category === filter)
  const preview = selection?.project
  const [stars, setStars] = useState({})

  /* GitHub star counts for the index rows (Leon-style OSS index), fetched
     only once the index scrolls into view. Failures are silent — rows
     simply render without a count. */
  useEffect(() => {
    let cancelled = false
    const targets = projects.filter((project) => project.source?.startsWith('https://github.com/'))

    function loadStars() {
      Promise.allSettled(
        targets.map(async (project) => {
          const repo = project.source.replace('https://github.com/', '').split('/').slice(0, 2).join('/')
          const response = await fetch(`https://api.github.com/repos/${repo}`, {
            headers: { Accept: 'application/vnd.github+json' },
          })
          if (!response.ok) throw new Error(repo)
          const data = await response.json()
          return [project.id, data.stargazers_count]
        }),
      ).then((results) => {
        if (cancelled) return
        const counts = {}
        for (const result of results) {
          if (result.status === 'fulfilled') counts[result.value[0]] = result.value[1]
        }
        setStars(counts)
      })
    }

    const indexSection = document.querySelector('.project-index')
    if (!indexSection || !('IntersectionObserver' in window)) {
      loadStars()
      return () => {
        cancelled = true
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        loadStars()
        observer.disconnect()
      }
    }, { rootMargin: '240px' })
    observer.observe(indexSection)

    return () => {
      cancelled = true
      observer.disconnect()
    }
  }, [])

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (selection && !dialog.open) dialog.showModal()
  }, [selection])

  function openPreview(project, event) {
    setSelection({ project, trigger: event.currentTarget })
  }

  function closePreview() {
    selection?.trigger.focus({ preventScroll: true })
    setSelection(null)
  }

  return (
    <section id="work" className="work" aria-labelledby="work-title" tabIndex={-1}>
      <div className="shell work-heading">
        <h2 id="work-title" className="kicker"><span className="section-number" aria-hidden="true">01</span>Selected work</h2>
        <a href="#project-index" className="text-link">Project index <span className="arrow" aria-hidden="true">↓</span></a>
      </div>

      {featuredProjects.map((project) => (
        <article className="featured-case" data-project={project.id} key={project.id} aria-labelledby={`case-${project.id}`}>
          <div className="shell case-layout">
            <div className="case-copy">
              <p className="kicker">{project.category}</p>
              <h3 id={`case-${project.id}`}>{project.title}</h3>
              <p className="case-description">{project.description}</p>
              <div className="case-actions">
                <Button href={project.demo} newTab>{project.demoLabel || 'Live demo'}</Button>
                <Button href={project.source} variant="outline" newTab>Source code</Button>
              </div>
              <ul className="case-stack" aria-label="Technologies">
                {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </div>
            {project.id === 'typencil' ? (
              /* Leon Lin cinetic-style film grid (.more): tall 9/16 + wide 16/9,
                 equal-height frames, caption under each — on this site's paper bg */
              <div className="film-grid">
                <figure className="film film--tall">
                  <div className="film-frame film-frame--tall">
                    <div className="typing-mock" aria-hidden="true">
                      <p className="typing-mock-eyebrow">Progress is practice, repeated.</p>
                      <div className="typing-keys">
                        <span>Q</span><span>W</span><span>E</span><span>R</span><span>T</span><span>Y</span>
                        <span className="typing-key--accent">↗</span>
                      </div>
                      <div className="typing-line">
                        <p>the quick brown fox</p>
                        <p>jumps over the lazy dog<span className="typing-caret" /></p>
                      </div>
                      <div className="typing-bars">
                        {Array.from({ length: 14 }, (_, i) => <span key={i} />)}
                      </div>
                      <div className="typing-mock-foot">
                        <span>Find your flow</span><span>01 / 03</span>
                      </div>
                    </div>
                  </div>
                  <figcaption>
                    <span className="film-name">Practice loop</span>
                    <span className="film-note">Timed tests with live speed &amp; accuracy</span>
                  </figcaption>
                </figure>
                <figure className="film film--wide">
                  <div className="film-frame film-frame--wide">
                    {/* Animated Typencil hero (motion from code, like Leon's films) — stands in for a demo video */}
                    <div className="wide-mock" aria-hidden="true">
                      <div className="wide-mock-nav">
                        <span className="wide-logo"><i>T</i>Typencil</span>
                        <div className="wide-mock-links">
                          <span>Practice</span><span>Typing lessons</span><span>Typing games</span><span>Daily challenge</span><span>My progress</span><span>Typing guides</span><span>About</span><span>Sign in</span>
                        </div>
                      </div>
                      <div className="wide-mock-body">
                        <div className="wide-mock-copy">
                          <p className="wide-eyebrow"><i />The personal progress lab</p>
                          <h3 className="wide-headline">
                            <span>Build a better</span>
                            <span className="wide-headline-accent">typing rhythm.<i className="wide-caret" /></span>
                          </h3>
                          <p className="wide-sub">Measure your speed, sharpen your accuracy, and make every keystroke count.</p>
                          <div className="wide-cta">
                            <span className="wide-btn">Start a free test <span>↗</span></span>
                            <span className="wide-link">Explore lessons →</span>
                          </div>
                          <div className="wide-workspace-block">
                            <p className="wide-eyebrow"><i />Your workspace / 01</p>
                            <p className="wide-workspace">Put your fingers<br />to work.</p>
                          </div>
                        </div>
                        <div className="wide-graph">
                          <p className="wide-graph-eyebrow">Progress is practice, repeated.</p>
                          <div className="wide-keys">
                            <span>Q</span><span>W</span><span>E</span><span>R</span><span>T</span><span>Y</span>
                            <span className="wide-key--accent">↗</span>
                          </div>
                          <div className="typing-bars wide-bars">
                            {Array.from({ length: 14 }, (_, i) => <span key={i} />)}
                          </div>
                          <div className="wide-graph-foot"><span>Find your flow</span><span>01 / 03</span></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <figcaption>
                    <span className="film-name">{project.title}</span>
                    <span className="film-note">The workspace — lessons, games &amp; daily challenge</span>
                  </figcaption>
                </figure>
              </div>
            ) : (
              <div className="case-media">
                {project.video ? (
                  <CaseVideo src={project.video} poster={project.image} label={`${project.title} demo`} />
                ) : (
                  <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
                )}
              </div>
            )}
          </div>
        </article>
      ))}

      <section className="project-index section" id="project-index" aria-labelledby="project-index-title" tabIndex={-1}>
        <div className="shell">
          <div className="section-heading">
            <h3 id="project-index-title">Project index</h3>
            <a className="text-link" href="https://github.com/kyiithelord?tab=repositories" target="_blank" rel="noopener noreferrer">
              All repositories <span className="arrow" aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map((label) => (
              <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}>
                {label}
              </button>
            ))}
          </div>
          <p className="sr-only" role="status">{visibleProjects.length} projects shown</p>
          <ul className="project-list">
            {visibleProjects.map((project) => (
              <li key={project.id}><ProjectCard project={project} stars={stars[project.id]} onPreview={(event) => openPreview(project, event)} /></li>
            ))}
          </ul>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className="project-preview"
        aria-labelledby={preview ? 'project-preview-title' : undefined}
        onClose={closePreview}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        {preview && (
          <div className="project-preview-content">
            <div className="project-preview-heading">
              <div>
                <p className="kicker">{preview.category}</p>
                <h2 id="project-preview-title">{preview.title}</h2>
              </div>
              <form method="dialog">
                <button className="project-preview-close" type="submit" aria-label="Close preview">×</button>
              </form>
            </div>
            {preview.image && <img className="project-preview-image" src={preview.image} alt={preview.imageAlt} />}
            <p className="project-preview-description">{preview.description}</p>
            <ul className="project-stack" aria-label="Technologies">
              {preview.stack.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
            <div className="project-preview-actions">
              {preview.demo && <Button href={preview.demo} newTab>{preview.demoLabel || 'Live demo'}</Button>}
              {preview.source && <Button href={preview.source} variant={preview.demo ? 'outline' : 'primary'} newTab>Source code</Button>}
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
