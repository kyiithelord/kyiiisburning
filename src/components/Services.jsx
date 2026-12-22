import ServiceCard from './ServiceCard'

const services = [
  {
    icon: 'interface',
    title: 'Websites & web apps',
    description: 'Responsive business websites, storefronts, and interfaces built to load quickly and work on any screen.',
  },
  {
    icon: 'integration',
    title: 'Odoo & API integrations',
    description: 'Odoo modules, backend services, and integrations that connect your tools and simplify everyday workflows.',
  },
  {
    icon: 'interactive',
    title: 'Interactive web experiences',
    description: 'Three.js visualizations and web interactions for products that benefit from motion or 3D.',
  },
]

export default function Services() {
  return (
    <section id="services" className="services section" aria-labelledby="services-title" tabIndex={-1}>
      <div className="shell">
        <div className="section-heading">
          <h2 id="services-title">How I can help</h2>
          <p>From a new website to the systems behind it.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => <ServiceCard key={service.title} {...service} />)}
        </div>
      </div>
    </section>
  )
}
