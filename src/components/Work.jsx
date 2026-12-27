import { useLayoutEffect, useRef, useState } from 'react'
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
        <h2 id="work-title" className="kicker">Selected work</h2>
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
            <div className="case-media">
              {project.video ? (
                <CaseVideo src={project.video} poster={project.image} label={`${project.title} demo`} />
              ) : (
                <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
              )}
            </div>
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
              <li key={project.id}><ProjectCard project={project} onPreview={(event) => openPreview(project, event)} /></li>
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
