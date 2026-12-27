import PropTypes from 'prop-types'

export default function ServiceCard({ title, description }) {
  return (
    <article className="service-card">
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

ServiceCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
}
