import Button from './Button'

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="shell about-layout">
        <h2 id="about-title">About me<span>.</span></h2>
        <div className="about-copy">
          <p className="about-lead">I’m Thet, a full-stack developer working across web interfaces, backend services, and Odoo.</p>
          <p>I build tools for people doing real work, from store teams keeping checkout running through network outages to teachers sharing lesson PDFs over local Wi-Fi. I care about clear navigation and code that the next developer can pick up.</p>
          <Button href="https://github.com/kyiithelord" variant="outline" newTab>Visit my GitHub</Button>
        </div>
      </div>
    </section>
  )
}
