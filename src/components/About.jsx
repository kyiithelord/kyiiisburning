import Button from './Button'

export default function About() {
  return (
    <section id="about" className="shell section about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="about-photo">
        <img src="./img/me_1.jpg" alt="Thet Zin Kyaw" width="1200" height="1600" loading="lazy" decoding="async" />
      </div>
      <div className="about-copy">
        <p className="eyebrow">About me</p>
        <h2 id="about-title">Hi, I’m <em>Thet.</em></h2>
        <p>I’m a software developer working across frontend interfaces, backend services, and Odoo. I build for the people using the product and the teams maintaining it.</p>
        <p>I care about clear navigation, responsive layouts, and code that’s easy to pick up when the product needs to grow.</p>
        <Button href="https://github.com/kyiithelord" variant="outline">View GitHub profile</Button>
      </div>
    </section>
  )
}
