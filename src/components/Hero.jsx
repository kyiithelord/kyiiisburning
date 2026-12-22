import Button from './Button'

const portfolioLinks = [
  { href: '#work', title: 'Selected work', detail: 'Websites and Odoo projects' },
  { href: '#services', title: 'Services', detail: 'Web development, integrations, and 3D' },
  { href: '#about', title: 'About me', detail: 'My approach to building for the web' },
]

export default function Hero() {
  return (
    <section id="home" className="shell hero" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero-copy">
        <p className="availability"><span aria-hidden="true" /> Available for projects</p>
        <h1 id="hero-title">Digital work,<br /><em>built to last.</em></h1>
        <p className="hero-description">
          I’m Thet Zin Kyaw, a software developer building fast websites, web apps, and Odoo integrations for businesses.
        </p>
        <div className="hero-actions">
          <Button href="#work" arrow="↓">Explore my work</Button>
          <Button href="#contact" variant="outline">Start a project</Button>
        </div>
      </div>

      <nav className="hero-index" aria-label="Explore the portfolio">
        <p className="eyebrow">Explore the portfolio</p>
        <ul>
          {portfolioLinks.map(({ href, title, detail }) => (
            <li key={href}>
              <a href={href}>
                <span>
                  <span className="hero-index-title">{title}</span>
                  <span className="hero-index-detail">{detail}</span>
                </span>
                <span className="hero-index-arrow arrow" aria-hidden="true">↘</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}
