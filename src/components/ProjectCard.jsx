import PropTypes from 'prop-types'

export default function ProjectCard({ imgSrc, title, category, thumbnailPosition, onPreview }) {
  return (
    <article className="project-card">
      <div className="project-image">
        <img src={imgSrc} alt="" loading="lazy" decoding="async" style={{ objectPosition: thumbnailPosition }} />
      </div>
      <div className="project-details">
        <div>
          <p className="eyebrow">{category === 'Websites' ? 'Website' : category}</p>
          <h3>{title}</h3>
        </div>
        <span className="project-expand" aria-hidden="true">+</span>
      </div>
      <button
        className="project-preview-trigger"
        type="button"
        aria-haspopup="dialog"
        aria-label={`Preview ${title}`}
        onClick={onPreview}
      />
    </article>
  )
}

ProjectCard.propTypes = {
  imgSrc: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  thumbnailPosition: PropTypes.string,
  onPreview: PropTypes.func.isRequired,
}
