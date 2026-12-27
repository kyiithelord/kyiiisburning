import { projects } from '../projects'

/* pos-offline-sync (298px) and theme7 (324px portrait) sources are too low-res
   for full-size band cards — they would blur, so they stay out of the band */
const shots = projects.filter(
  (project) => project.image && project.id !== 'pos-offline-sync' && project.id !== 'theme7',
)

export default function ShowcaseBand() {
  return (
    <section className="showcase-band" aria-labelledby="showcase-title">
      <h2 id="showcase-title" className="sr-only">Project showcase</h2>
      <ul className="showcase-band-track">
        {shots.map((project) => (
          <li className="showcase-shot" key={project.id}>
            <a
              href={project.demo ?? '#work'}
              target={project.demo ? '_blank' : undefined}
              rel={project.demo ? 'noopener noreferrer' : undefined}
              aria-label={`${project.title} live demo`}
            >
              {/* Eager: lazy loading never triggers reliably inside the transformed travel track */}
              <img src={project.image} alt="" loading="eager" decoding="async" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
