import { useEffect, useMemo, useRef, useState } from 'react'
import { projects } from '../projects'

const sections = [
  { label: 'Selected work', hint: 'Section', hash: '#work' },
  { label: 'Services', hint: 'Section', hash: '#services' },
  { label: 'About / Demos', hint: 'Section', hash: '#about' },
  { label: 'Technical skills', hint: 'Section', hash: '#skills' },
  { label: 'Shipped', hint: 'Section', hash: '#recognition-title' },
  { label: 'Contact', hint: 'Section', hash: '#contact' },
  { label: 'Demos page', hint: 'Page', hash: '#demos' },
  { label: 'Home', hint: 'Section', hash: '#home' },
]

const quickLinks = [
  { label: 'Open GitHub profile', hint: 'External', href: 'https://github.com/kyiithelord' },
  { label: 'Email me', hint: 'Mailto', href: 'mailto:thetzinkyaw9727@gmail.com' },
]

const projectItems = projects.map((project) => ({
  label: project.title,
  hint: project.demo ? `${project.category} · Live` : project.category,
  ...(project.demo
    ? { href: project.demo }
    : { hash: '#project-index' }),
}))

const allItems = [...sections, ...projectItems, ...quickLinks]

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const returnFocusRef = useRef(null)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return allItems
    return allItems.filter((item) => `${item.label} ${item.hint}`.toLowerCase().includes(q))
  }, [query])

  useEffect(() => {
    function onKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((current) => !current)
      }
    }
    function onOpenEvent() {
      setOpen(true)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('open-command-palette', onOpenEvent)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('open-command-palette', onOpenEvent)
    }
  }, [])

  useEffect(() => {
    if (!open) return undefined
    returnFocusRef.current = document.activeElement
    setQuery('')
    setActive(0)
    if (window.lenis) window.lenis.stop()
    document.documentElement.style.overflow = 'hidden'
    const frame = requestAnimationFrame(() => inputRef.current?.focus())
    return () => {
      cancelAnimationFrame(frame)
      if (window.lenis) window.lenis.start()
      document.documentElement.style.overflow = ''
      returnFocusRef.current?.focus?.()
    }
  }, [open])

  function close() {
    setOpen(false)
  }

  function activate(item) {
    close()
    if (!item) return
    if (item.hash) {
      window.location.hash = item.hash
    } else if (item.href) {
      window.open(item.href, '_blank', 'noopener')
    }
  }

  function onInputKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((current) => (visible.length ? (current + 1) % visible.length : 0))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((current) => (visible.length ? (current - 1 + visible.length) % visible.length : 0))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      activate(visible[active])
    } else if (event.key === 'Escape') {
      close()
    }
  }

  if (!open) return null

  return (
    <div
      className="palette-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <div className="palette" role="dialog" aria-modal="true" aria-label="Command palette">
        <div className="palette-input-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Search projects, demos, sections…"
            aria-label="Search projects, demos and sections"
            autoComplete="off"
            spellCheck={false}
          />
          <kbd>esc</kbd>
        </div>
        <ul className="palette-list" data-lenis-prevent aria-label="Results">
          {visible.map((item, index) => (
            <li key={`${item.label}-${index}`}>
              <button
                type="button"
                className={index === active ? 'is-active' : undefined}
                onMouseEnter={() => setActive(index)}
                onClick={() => activate(item)}
              >
                <span>{item.label}</span>
                <span className="palette-hint">{item.hint}</span>
              </button>
            </li>
          ))}
          {visible.length === 0 && <li className="palette-empty">No results for “{query}”</li>}
        </ul>
        <div className="palette-foot" aria-hidden="true">
          <span>↑↓ navigate</span>
          <span>↵ open</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  )
}
