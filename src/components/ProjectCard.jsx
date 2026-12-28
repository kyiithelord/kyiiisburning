import PropTypes from 'prop-types'

export default function ProjectCard({ project, stars, onPreview }) {
  return (
    <article className="project-card">
      <h3>{project.title}</h3>
      <p className="project-summary">{project.description}</p>
      <p className="project-category">{project.category}</p>
      {typeof stars === 'number' && stars > 0 && (
        <span className="project-stars">
          <span aria-hidden="true">★</span> {stars >= 1000 ? `${(stars / 1000).toFixed(1).replace(/\.0$/, '')}K` : stars}
          <span className="sr-only"> GitHub stars</span>
        </span>
      )}
      <span className="project-expand" aria-hidden="true">↗</span>
      <button
        className="project-preview-trigger"
        type="button"
        aria-haspopup="dialog"
        aria-label={`Preview ${project.title}`}
        onClick={onPreview}
      />
    </article>
  )
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
  stars: PropTypes.number,
  onPreview: PropTypes.func.isRequired,
}
