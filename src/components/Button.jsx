import PropTypes from 'prop-types'

export default function Button({ href, children, arrow = '↗', variant = 'primary', newTab = false }) {
  return (
    <a
      className={`button button--${variant}`}
      href={href}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noopener noreferrer' : undefined}
    >
      {children}
      <span className="arrow" aria-hidden="true">{arrow}</span>
      {newTab && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}

Button.propTypes = {
  href: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  arrow: PropTypes.string,
  variant: PropTypes.oneOf(['primary', 'outline']),
  newTab: PropTypes.bool,
}
