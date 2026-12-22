import PropTypes from 'prop-types'

export default function ServiceCard({ icon, title, description }) {
  return (
    <article className="service-card">
      <span className={`service-icon service-icon--${icon}`} aria-hidden="true"><span /></span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

ServiceCard.propTypes = {
  icon: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
}
