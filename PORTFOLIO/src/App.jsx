import { useState } from 'react'
import heroImage from '../Images/background.jpg'
import portraitImage from '../Images/me.png'
import contactImage from '../Images/pic3.jpg'

const services = [
  {
    number: '01',
    title: 'Web development',
    description:
      'Responsive, thoughtfully built websites that feel at home on every screen and stay fast as they grow.',
    link: 'web-development.html',
    linkText: 'Explore web development',
  },
  {
    number: '02',
    title: 'Software development',
    description:
      'From a clear plan to tested, dependable software, with careful attention to the details behind the interface.',
    link: 'software-development.html',
    linkText: 'Discuss a project',
  },
  {
    number: '03',
    title: 'Hardware & maintenance',
    description:
      'Practical help with computer setup, troubleshooting, upgrades, and preventive maintenance.',
    link: 'hardware-maintenance.html',
    linkText: 'Get in touch',
  },
]

const skills = [
  'Web development',
  'Software development',
  'Python',
  'Computer networks',
  'Problem solving',
  'Technical writing',
  'Hardware maintenance',
  'Experimentation',
]

function Arrow({ className = '' }) {
  return <span aria-hidden="true" className={`arrow ${className}`}>↗</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="hero" id="home" style={{ '--hero-image': `url(${heroImage})` }}>
        <nav className="nav wrap" aria-label="Main navigation">
          <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Samuel Marete, home">
            SM<span>.</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
          <div className={`nav-links${menuOpen ? ' is-open' : ''}`}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="https://github.com/SamuelMarete" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>Contact <Arrow /></a>
          </div>
        </nav>

        <div className="hero-content wrap">
          <p className="eyebrow hero-eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER & WEB DEVELOPER</p>
          <h1>Samuel<br /><span>Marete</span><i>.</i></h1>
          <div className="hero-bottom">
            <p>Building useful things for the<br className="desktop-break" /> web and the people behind it.</p>
            <a className="text-link hero-link" href="#about">A little about me <Arrow /></a>
          </div>
        </div>
        <div className="hero-index" aria-hidden="true">01 — 04</div>
        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
      </header>

      <main>
        <section className="about section" id="about">
          <div className="wrap about-grid">
            <div className="about-photo-wrap">
              <div className="photo-frame">
                <img src={portraitImage} alt="Portrait of Samuel Marete" className="about-photo" />
              </div>
              <span className="photo-caption">A curious mind, always building.</span>
            </div>
            <div className="about-copy">
              <p className="eyebrow"><span className="section-number">01</span> GET TO KNOW ME</p>
              <h2>Good work starts<br />with <span>curiosity.</span></h2>
              <p className="body-copy">I’m Samuel, a software engineer and full-stack developer who enjoys turning complex problems into thoughtful, reliable digital experiences. I work across the development process, from shaping an idea and designing an interface to building, testing, and maintaining the software behind it.</p>
              <p className="body-copy">I care about making technology useful, accessible, and built to last. Every new project is a chance to learn something and make an idea real.</p>
              <a className="button-link" href="mailto:skimemia165@gmail.com">Say hello <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span className="section-number">02</span> WHAT I DO</p>
                <h2>Ways I can <span>help.</span></h2>
              </div>
              <p className="heading-note">A mix of creative thinking<br />and hands-on problem solving.</p>
            </div>
            <div className="service-list">
              {services.map((service) => (
                <article className="service-row" key={service.number}>
                  <span className="service-number">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a className="service-link" href={service.link} aria-label={service.linkText}>
                    <Arrow />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="wrap skills-grid">
            <div>
              <p className="eyebrow"><span className="section-number">03</span> THE TOOLKIT</p>
              <h2>Skills in<br /><span>practice.</span></h2>
              <p className="skills-intro">A growing toolkit for building, fixing, and figuring things out.</p>
            </div>
            <ul className="skill-list">
              {skills.map((skill, index) => (
                <li key={skill}><span>0{index + 1}</span>{skill}<Arrow /></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="approach section" id="approach">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span className="section-number">04</span> HOW I WORK</p>
                <h2>Thoughtful from<br /><span>start to finish.</span></h2>
              </div>
              <p className="heading-note">A clear process keeps the<br />focus on solving the right problem.</p>
            </div>
            <div className="approach-grid">
              <article className="approach-step">
                <span>01 / UNDERSTAND</span>
                <h3>Start with the why.</h3>
                <p>Get clear on the people, needs, and constraints behind the idea before choosing a solution.</p>
              </article>
              <article className="approach-step">
                <span>02 / BUILD</span>
                <h3>Make it useful.</h3>
                <p>Break the work into practical steps and build an experience that is clear, responsive, and reliable.</p>
              </article>
              <article className="approach-step">
                <span>03 / REFINE</span>
                <h3>Test and improve.</h3>
                <p>Check the details, learn from feedback, and make improvements that help the result last.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="github section" id="github">
          <div className="wrap github-inner">
            <div>
              <p className="eyebrow"><span className="section-number">05</span> FIND ME ONLINE</p>
              <h2>Code, notes<br />& <span>experiments.</span></h2>
            </div>
            <div className="github-copy">
              <p>Visit my GitHub profile to explore my repositories, projects, and experiments as I continue learning and building.</p>
              <a className="button-link" href="https://github.com/SamuelMarete" target="_blank" rel="noreferrer">Visit GitHub profile <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="contact section" id="contact" style={{ '--contact-image': `url(${contactImage})` }}>
          <div className="wrap contact-inner">
            <p className="eyebrow"><span className="section-number">06</span> HAVE SOMETHING IN MIND?</p>
            <h2>Let’s make it<br /><span>happen.</span></h2>
            <a className="contact-email" href="mailto:skimemia165@gmail.com">skimemia165@gmail.com <Arrow /></a>
            <a className="phone-link" href="tel:+254708646127">+254 708 646 127</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <a className="wordmark" href="#home">SM<span>.</span></a>
          <p>Designed with curiosity. © {new Date().getFullYear()} Samuel Marete.</p>
          <a className="back-top" href="#home">BACK TO TOP <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  )
}

export default App