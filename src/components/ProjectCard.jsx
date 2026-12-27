import PropTypes from 'prop-types'

export default function ProjectCard({ project, onPreview }) {
  return (
    <article className="project-card">
      <h3>{project.title}</h3>
      <p className="project-summary">{project.description}</p>
      <p className="project-category">{project.category}</p>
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
  onPreview: PropTypes.func.isRequired,
}
