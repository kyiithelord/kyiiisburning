import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'

const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Let’s talk' },
]

export default function Navbar({ navOpen, onNavigate }) {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const sections = navigation.map(({ id }) => document.getElementById(id))
    const header = document.querySelector('.site-header')
    let frame = 0

    const update = () => {
      frame = 0
      const readingLine = header.offsetHeight + 32
      const lastReached = sections.findLast((section) => section.getBoundingClientRect().top <= readingLine)
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
      setActive(atBottom ? 'contact' : lastReached?.id ?? 'home')
    }

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    const resizeObserver = new ResizeObserver(scheduleUpdate)
    resizeObserver.observe(document.querySelector('main'))

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      resizeObserver.disconnect()
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <nav className="primary-nav" id="primary-navigation" aria-label="Main navigation" data-open={navOpen}>
      {navigation.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          className={id === 'contact' ? 'nav-contact' : 'nav-link'}
          aria-current={active === id ? 'location' : undefined}
          onClick={onNavigate}
        >
          {label}
          {id === 'contact' && <span className="arrow" aria-hidden="true">↗</span>}
        </a>
      ))}
    </nav>
  )
}

Navbar.propTypes = {
  navOpen: PropTypes.bool.isRequired,
  onNavigate: PropTypes.func.isRequired,
}
