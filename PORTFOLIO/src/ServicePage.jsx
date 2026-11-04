const services = {
  'web-development': {
    number: '01',
    name: 'Web development',
    accent: 'web.',
    intro: 'Responsive, accessible websites designed to make information easy to find and interactions feel natural on any screen.',
    overview: 'A useful website starts with understanding its audience and purpose. From there, I can help shape the structure, build the front end, and check that the experience works across devices.',
    includes: ['Responsive page layouts', 'Clear navigation and content structure', 'Interactive front-end features', 'Cross-device checks and refinement'],
  },
  'software-development': {
    number: '02',
    name: 'Software development',
    accent: 'software.',
    intro: 'Practical software built around a real problem, with clear requirements, careful implementation, and testing along the way.',
    overview: 'Good software is more than code. It takes a shared understanding of the problem, thoughtful decisions about how the parts fit together, and steady testing as the solution develops.',
    includes: ['Problem definition and requirements', 'Planning and implementation', 'Testing and debugging', 'Documentation and ongoing improvement'],
  },
  'hardware-maintenance': {
    number: '03',
    name: 'Hardware & maintenance',
    accent: 'maintenance.',
    intro: 'Hands-on help with computer setup, troubleshooting, upgrades, and routine maintenance to keep equipment working reliably.',
    overview: 'When a computer slows down or stops working as expected, a systematic check can help identify the cause. The right next step may be a repair, an upgrade, or a simple maintenance routine.',
    includes: ['Computer setup and component checks', 'Troubleshooting common hardware issues', 'Upgrade planning and installation', 'Preventive maintenance guidance'],
  },
}

function ServicePage({ slug }) {
  const service = services[slug] ?? services['web-development']
  const related = Object.entries(services).filter(([key]) => key !== slug)

  return (
    <div className="service-page">
      <header className="wrap service-nav">
        <a className="wordmark" href="index.html" aria-label="Samuel Marete, home">SM<span>.</span></a>
        <a className="service-back" href="index.html#services"><span aria-hidden="true">←</span> All services</a>
        <a className="service-nav-contact" href="mailto:skimemia165@gmail.com">Let’s talk <span className="arrow" aria-hidden="true">↗</span></a>
      </header>

      <main className="wrap service-main">
        <p className="eyebrow"><span className="section-number">{service.number}</span> WHAT I DO</p>
        <h1>{service.name}<br /><span>{service.accent}</span></h1>
        <p className="service-lede">{service.intro}</p>

        <div className="service-details">
          <div>
            <h2>A considered approach</h2>
            <p>{service.overview}</p>
            <p>Every project is different. We can start with a conversation about what you need, agree on a sensible scope, and take it one step at a time.</p>
          </div>
          <div>
            <h2>Areas of focus</h2>
            <ul className="service-points">
              {service.includes.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>

        <nav className="service-related" aria-label="Other services">
          {related.map(([key, item]) => <a href={`${key}.html`} key={key}>{item.name} <span className="arrow" aria-hidden="true">↗</span></a>)}
        </nav>

        <section className="service-cta">
          <h2>Have a project in mind?</h2>
          <p>Tell me what you’re working on and what you’d like to make happen.</p>
          <a className="button-link" href="mailto:skimemia165@gmail.com">Get in touch <span className="arrow" aria-hidden="true">↗</span></a>
        </section>
      </main>

      <footer className="service-footer">
        <div className="wrap"><span>© {new Date().getFullYear()} Samuel Marete</span><a href="https://github.com/SamuelMarete" target="_blank" rel="noreferrer">GitHub <span className="arrow" aria-hidden="true">↗</span></a></div>
      </footer>
    </div>
  )
}

export default ServicePage