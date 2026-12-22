import PropTypes from 'prop-types'

export default function SkillCart({ name, image }) {
  return (
    <li className="skill">
      <img src={`./img/${image}`} alt="" width="24" height="24" loading="lazy" decoding="async" />
      {name}
    </li>
  )
}

SkillCart.propTypes = {
  name: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
}
