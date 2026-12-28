import ServiceCard from './ServiceCard'

const services = [
  {
    title: 'Web applications',
    description: 'Responsive websites and apps with accessible interfaces, from storefronts to learning tools.',
  },
  {
    title: 'Odoo & API integrations',
    description: 'Custom Odoo modules, POS workflows, and integrations that connect business events with the tools teams use every day.',
  },
  {
    title: 'Interactive 3D',
    description: 'Browser-based visualizations and simulations that let people explore products and technical concepts hands-on.',
  },
]

export default function Services() {
  return (
    <section id="services" className="shell services section" aria-labelledby="services-title" tabIndex={-1}>
      <div className="section-heading">
        <h2 id="services-title"><span className="section-number" aria-hidden="true">02</span>What I build<span>.</span></h2>
      </div>
      <div className="service-grid">
        {services.map((service) => <ServiceCard key={service.title} {...service} />)}
      </div>
    </section>
  )
}
