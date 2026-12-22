import { useLayoutEffect, useRef, useState } from 'react'
import ProjectCard from './ProjectCard'

const works = [
  {
    imgSrc: './img/discord-preview.webp',
    title: 'Discord for Odoo',
    category: 'Odoo',
    description: 'Connect Odoo to Discord and send business updates straight to the channels your team uses.',
    projectLink: 'https://apps.odoo.com/apps/modules/19.0/discord_odoo',
  },
  {
    imgSrc: './img/challenge.jpg',
    title: 'Easybank Landing Page',
    category: 'Websites',
    description: 'A responsive digital banking landing page built as a frontend design challenge.',
    projectLink: 'https://challence-frontend.netlify.app/',
    thumbnailPosition: 'center top',
  },
  {
    imgSrc: './img/telegram-preview.webp',
    title: 'Telegram Notification Center',
    category: 'Odoo',
    description: 'Bring Odoo notifications into Telegram so teams can keep up with activity on the go.',
    projectLink: 'https://apps.odoo.com/apps/modules/19.0/telegram_notification',
  },
  {
    imgSrc: './img/theme7.png',
    title: 'Theme7',
    category: 'Odoo',
    description: 'A premium Odoo website theme with layouts for business pages and online stores.',
    projectLink: 'https://apps.odoo.com/apps/themes/19.0/theme7',
    thumbnailPosition: 'center 30%',
  },
  {
    imgSrc: './img/ecomerce.jpg',
    title: 'E-commerce Storefront',
    category: 'Websites',
    description: 'A storefront demo with product categories, ratings, and a working shopping cart.',
    projectLink: 'https://js-cart-twframe.netlify.app/',
  },
  {
    imgSrc: './img/pos.jpg',
    title: 'Smart POS Offline Sync',
    category: 'Odoo',
    description: 'An offline sync module for Odoo Point of Sale that helps keep checkout moving through network interruptions.',
    projectLink: 'https://apps.odoo.com/apps/modules/19.0/pos_offline_sync_smart',
    thumbnailPosition: 'center 68%',
  },
]

const filters = ['All work', 'Websites', 'Odoo']

export default function Work() {
  const [filter, setFilter] = useState(filters[0])
  const [selection, setSelection] = useState(null)
  const dialogRef = useRef(null)
  const projects = filter === filters[0] ? works : works.filter(({ category }) => category === filter)
  const preview = selection?.project

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (selection && !dialog.open) dialog.showModal()
  }, [selection])

  function openPreview(project, event) {
    setSelection({ project, trigger: event.currentTarget })
  }

  function closePreview() {
    if (!dialogRef.current.open) selection?.trigger.focus({ preventScroll: true })
  }

  return (
    <section id="work" className="shell section work" aria-labelledby="work-title" tabIndex={-1}>
      <div className="section-heading work-heading">
        <h2 id="work-title">Selected work</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((label) => (
            <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">{projects.length} projects shown</p>
      <ul className="project-grid">
        {projects.map((project) => (
          <li key={project.title}>
            <ProjectCard
              imgSrc={project.imgSrc}
              title={project.title}
              category={project.category}
              thumbnailPosition={project.thumbnailPosition}
              onPreview={(event) => openPreview(project, event)}
            />
          </li>
        ))}
      </ul>
      <dialog
        ref={dialogRef}
        className="project-preview"
        aria-labelledby={preview ? 'project-preview-title' : undefined}
        onClose={closePreview}
      >
        {preview && (
          <>
            <div className="project-preview-heading">
              <h2 id="project-preview-title">{preview.title}</h2>
              <form method="dialog">
                <button className="project-preview-close" type="submit" aria-label="Close preview">×</button>
              </form>
            </div>
            <img className="project-preview-image" src={preview.imgSrc} alt={`Screenshot of ${preview.title}`} />
            <div className="project-preview-details">
              <p>{preview.description}</p>
              <a className="button button--primary" href={preview.projectLink} target="_blank" rel="noopener noreferrer" aria-label="Open project (opens in a new tab)">
                Open project <span className="arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}
