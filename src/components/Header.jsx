import { useEffect, useRef, useState } from 'react'
import Navbar from './Navbar'

export default function Header() {
  const [navOpen, setNavOpen] = useState(false)
  const headerRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    if (!navOpen) return

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setNavOpen(false)
        toggleRef.current.focus()
      }
    }

    const closeOutside = (event) => {
      if (!headerRef.current.contains(event.target)) setNavOpen(false)
    }

    const desktop = window.matchMedia('(min-width: 761px)')
    const closeOnResize = (event) => {
      if (event.matches) setNavOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    desktop.addEventListener('change', closeOnResize)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      desktop.removeEventListener('change', closeOnResize)
    }
  }, [navOpen])

  return (
    <header className="site-header" ref={headerRef}>
      <div className="shell header-inner">
        <a className="brand" href="#home" onClick={() => setNavOpen(false)}>
          <span className="brand-mark" aria-hidden="true">TZ</span>
          <span>Thet Zin Kyaw</span>
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-controls="primary-navigation"
          aria-expanded={navOpen}
          aria-label={navOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setNavOpen(!navOpen)}
          ref={toggleRef}
        >
          <span aria-hidden="true" />
        </button>
        <Navbar navOpen={navOpen} onNavigate={() => setNavOpen(false)} />
      </div>
    </header>
  )
}
