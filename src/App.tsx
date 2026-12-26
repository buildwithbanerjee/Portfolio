import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Code2, Cpu, Github,
  Globe2, Layers3, Mail, Menu, Monitor, Radio, Sparkles, X,
} from 'lucide-react'
import { useState } from 'react'

const email = 'contact_aniket.banerjee@proton.me'

const projects = [
  {
    number: '01',
    name: 'Zyro Client',
    type: 'DESKTOP SOFTWARE',
    description: 'A Minecraft launcher shaped around speed, control, and a cleaner player experience.',
    tags: ['Rust', 'Desktop', 'Modrinth'],
    href: 'https://zyro-client.pages.dev',
    repo: 'https://github.com/buildwithaniket/zyro-client',
    accent: 'violet',
    icon: Monitor,
  },
  {
    number: '02',
    name: 'Mathmusic',
    type: 'EXPERIMENTAL WEB',
    description: 'A browser-based playground where audio becomes mathematics and mathematics becomes sound.',
    tags: ['React', 'TypeScript', 'Web Audio'],
    href: 'https://github.com/buildwithbanerjee/Mathmusic',
    repo: 'https://github.com/buildwithbanerjee/Mathmusic',
    accent: 'blue',
    icon: Radio,
  },
  {
    number: '03',
    name: 'PHOTON',
    type: 'ANDROID UTILITY',
    description: 'A focused flashlight utility with strobe and SOS modes, built for practical use.',
    tags: ['Android', 'Kotlin', 'Mobile'],
    href: 'https://github.com/buildwithbanerjee/Photon',
    repo: 'https://github.com/buildwithbanerjee/Photon',
    accent: 'pink',
    icon: Sparkles,
  },
]

const capabilities = [
  { icon: Code2, title: 'Software engineering', text: 'Web apps, desktop tools, and practical utilities.' },
  { icon: Cpu, title: 'Systems thinking', text: 'Understanding the layers beneath the interface.' },
  { icon: Layers3, title: 'Product building', text: 'Turning rough ideas into useful, working experiences.' },
  { icon: Globe2, title: 'Open web', text: 'Lightweight, accessible, and thoughtfully engineered.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="site-shell">
      <div className="noise" aria-hidden="true" />
      <div className="orb orb-a" aria-hidden="true" />
      <div className="orb orb-b" aria-hidden="true" />

      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Build with Aniket home">
          <span className="brand-symbol">b<span>.</span></span>
          <span className="brand-name">buildwith<span>aniket</span></span>
        </a>

        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#approach" onClick={closeMenu}>Approach</a>
        </nav>

        <a className="header-cta" href={`mailto:${email}?subject=Let's%20connect`}>
          Get in touch <ArrowUpRight size={15} />
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <div className="availability"><span className="pulse-dot" /> INDEPENDENT DEVELOPER <i /> INDIA</div>
          <p className="hero-pretitle">IDEAS, MEET IMPLEMENTATION.</p>
          <h1>Building things<br />that <span className="gradient-text">make sense.</span></h1>
          <p className="hero-intro">
            I'm Aniket Banerjee, a software developer and digital product builder.
            I work across software, systems, and the space where curious ideas become real.
          </p>
          <div className="hero-buttons">
            <a className="button button-main" href="#work">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-quiet" href={`mailto:${email}`}>Say hello <ArrowRight size={16} /></a>
          </div>
          <div className="hero-meta"><span>SOFTWARE</span><b>✳</b><span>SYSTEMS</span><b>✳</b><span>PRODUCTS</span></div>
        </div>

        <div className="hero-art" aria-label="Abstract violet and blue orbital artwork">
          <div className="art-halo halo-one" />
          <div className="art-halo halo-two" />
          <div className="orbit orbit-one"><span /></div>
          <div className="orbit orbit-two"><span /></div>
          <div className="orbit orbit-three"><span /></div>
          <div className="core">
            <div className="core-inner"><span>b<span>.</span></span></div>
          </div>
          <div className="art-cross cross-one">+</div>
          <div className="art-cross cross-two">✳</div>
          <div className="art-caption caption-top">FIG. 01 <span>CREATIVE SYSTEMS</span></div>
          <div className="art-caption caption-bottom"><span>25°N 82°E</span> BUILT WITH CURIOSITY</div>
        </div>
        <a className="scroll-hint" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={16} /></a>
        <div className="hero-index">01 <span>/ 04</span></div>
      </section>

      <section className="intro-section section-wrap" id="about">
        <div className="section-label"><span>01</span> / A LITTLE INTRODUCTION</div>
        <div className="intro-layout">
          <h2>Curiosity is the<br /><span>starting point.</span></h2>
          <div className="intro-copy">
            <p className="lead">I like understanding how things work, then making something useful from what I learn.</p>
            <p>My interests move between interfaces and infrastructure, software and hardware, experimentation and practical engineering. I care about the details, but never lose sight of the thing being built.</p>
            <a className="text-link" href="https://github.com/buildwithbanerjee" target="_blank" rel="noreferrer">A little more on GitHub <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </section>

      <section className="work-section section-wrap" id="work">
        <div className="section-heading">
          <div><div className="section-label"><span>02</span> / SELECTED WORK</div><h2>Things in <span>motion.</span></h2></div>
          <p>A few projects from the workbench.<br />Built through experiments, iterations, and persistence.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => {
            const Icon = project.icon
            return (
              <article className={`project-card ${project.accent}`} key={project.number}>
                <div className="project-top"><span>{project.number} / {project.type}</span><span className="project-arrow"><ArrowUpRight size={18} /></span></div>
                <div className="project-visual"><div className="visual-grid" /><div className="visual-orbit visual-orbit-a" /><div className="visual-orbit visual-orbit-b" /><div className="visual-icon"><Icon size={34} strokeWidth={1.2} /></div><span className="visual-index">0{project.number}</span></div>
                <div className="project-info">
                  <h3>{project.name}</h3><p>{project.description}</p>
                  <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <div className="project-links"><a href={project.href} target="_blank" rel="noreferrer">Explore project <ArrowUpRight size={15} /></a><a className="repo-link" href={project.repo} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source on GitHub`}><Github size={17} /></a></div>
                </div>
              </article>
            )
          })}
        </div>
        <div className="all-work"><span>MORE EXPERIMENTS LIVE IN THE REPOSITORIES</span><a href="https://github.com/buildwithbanerjee?tab=repositories" target="_blank" rel="noreferrer">Browse GitHub <ArrowUpRight size={15} /></a></div>
      </section>

      <section className="approach-section section-wrap" id="approach">
        <div className="section-label"><span>03</span> / HOW I THINK</div>
        <div className="approach-heading"><h2>Different layers.<br /><span>One curious mind.</span></h2><p>I enjoy moving between disciplines. The interesting work often happens where they overlap.</p></div>
        <div className="capability-grid">
          {capabilities.map((item, index) => {
            const Icon = item.icon
            return <article className="capability" key={item.title}><div className="capability-number">0{index + 1}</div><div className="capability-icon"><Icon size={21} strokeWidth={1.5} /></div><h3>{item.title}</h3><p>{item.text}</p></article>
          })}
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-glow" />
        <div className="section-label"><span>04</span> / YOUR TURN</div>
        <div className="contact-content"><p>HAVE AN IDEA? A QUESTION? A GOOD PROBLEM?</p><h2>Let's make<br /><span>something real.</span></h2><a className="button button-main" href={`mailto:${email}?subject=Let's%20build%20something`}>Start a conversation <ArrowUpRight size={17} /></a></div>
        <div className="contact-decoration">b<span>.</span></div>
      </section>

      <footer className="footer">
        <a className="footer-brand" href="#home">buildwith<span>aniket</span></a>
        <span className="footer-note">DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</span>
        <div className="footer-links"><a href="https://github.com/buildwithbanerjee" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href={`mailto:${email}`} aria-label="Email"><Mail size={17} /></a></div>
        <span className="copyright">© {new Date().getFullYear()} ANIKET BANERJEE</span>
      </footer>
    </main>
  )
}

export default App
