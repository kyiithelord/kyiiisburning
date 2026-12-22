import PropTypes from 'prop-types'

export default function Button({ href, children, arrow = '↗', variant = 'primary' }) {
  return (
    <a className={`button button--${variant}`} href={href}>
      {children}
      <span className="arrow" aria-hidden="true">{arrow}</span>
    </a>
  )
}

Button.propTypes = {
  href: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  arrow: PropTypes.string,
  variant: PropTypes.oneOf(['primary', 'outline']),
}
