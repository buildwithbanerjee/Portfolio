import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Check,
  Command, Github, Layers3, Mail, Menu, MoveUpRight, Orbit,
  RadioTower, Sparkles, X, Zap,
} from 'lucide-react'
import { useState } from 'react'

const email = 'contact_aniket.banerjee@proton.me'

const principles = [
  { number: '01', title: 'Think in systems', text: 'The interface is only the visible layer. I care about the architecture, constraints, and decisions underneath it.', icon: Layers3 },
  { number: '02', title: 'Make it useful', text: 'A good idea earns its place by solving a real problem, not by collecting features.', icon: Zap },
  { number: '03', title: 'Respect the details', text: 'Performance, clarity, accessibility, and the small interactions are part of the product.', icon: Sparkles },
]

const buildNotes = [
  { label: 'PRODUCT', value: 'Desktop experience' },
  { label: 'FOCUS', value: 'Control · clarity · speed' },
  { label: 'ECOSYSTEM', value: 'Minecraft · Modrinth' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="portfolio">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <header className="topbar">
        <a className="identity" href="#home" aria-label="Aniket Banerjee, home" onClick={closeMenu}>
          <span className="identity-mark">A<span>/</span>B</span>
          <span className="identity-copy">ANIKET BANERJEE<small>SOFTWARE & DIGITAL PRODUCTS</small></span>
        </a>
        <button className="nav-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <nav className={menuOpen ? 'navigation navigation-open' : 'navigation'} aria-label="Main navigation">
          <a href="#manifesto" onClick={closeMenu}>Perspective</a>
          <a href="#featured" onClick={closeMenu}>Selected work</a>
          <a href="#approach" onClick={closeMenu}>Approach</a>
        </nav>
        <a className="nav-contact" href={`mailto:${email}?subject=Let's%20connect`}>LET'S TALK <MoveUpRight size={14} /></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-rail"><span>INDEPENDENT DEVELOPER</span><i /> <span>INDIA · 2026</span></div>
        <div className="hero-main">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> SOFTWARE / SYSTEMS / PRODUCT</div>
            <h1>Ideas are<br />easy. <span>Making</span><br /><em>them real</em><b>.</b></h1>
            <p className="hero-description">I'm Aniket Banerjee. I design and build software with a systems mindset, a product instinct, and an unreasonable appreciation for the details.</p>
            <div className="hero-actions">
              <a className="action-primary" href="#featured">Explore selected work <ArrowUpRight size={17} /></a>
              <a className="action-secondary" href="https://github.com/buildwithbanerjee" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
            </div>
            <div className="hero-footnote"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></div>
          </div>

          <div className="hero-visual" aria-label="Abstract violet and blue orbital artwork">
            <div className="visual-coordinate coordinate-a">25°N<br />82°E</div>
            <div className="visual-coordinate coordinate-b">FIG. 001<br /><span>BUILD / REFINE / REPEAT</span></div>
            <div className="visual-glow" />
            <div className="visual-ring ring-a"><i /></div>
            <div className="visual-ring ring-b"><i /></div>
            <div className="visual-ring ring-c"><i /></div>
            <div className="visual-core"><div className="core-glass"><span>A</span><b>.</b></div></div>
            <div className="visual-cross cross-a">✳</div>
            <div className="visual-cross cross-b">+</div>
            <div className="visual-tag tag-a"><span /> CURIOUS BY DEFAULT</div>
            <div className="visual-tag tag-b"><Orbit size={13} /> BUILT WITH INTENT</div>
          </div>
        </div>
        <div className="hero-bottomline"><span>SCROLL A LITTLE. THINK A LOT.</span><span>01 <i>/</i> 04</span></div>
      </section>

      <div className="signal-strip" aria-label="Areas of interest">
        <div className="signal-track"><span>SOFTWARE ENGINEERING</span><b>✳</b><span>PRODUCT THINKING</span><b>✳</b><span>EDGE SYSTEMS</span><b>✳</b><span>EXPERIMENTAL BUILDS</span><b>✳</b><span>SOFTWARE ENGINEERING</span><b>✳</b><span>PRODUCT THINKING</span><b>✳</b></div>
      </div>

      <section className="manifesto section" id="manifesto">
        <div className="section-kicker"><span>01 / PERSPECTIVE</span><span>THE WHY BEHIND THE WORK</span></div>
        <div className="manifesto-grid">
          <h2>Not here to<br />ship <span>more noise.</span></h2>
          <div className="manifesto-copy">
            <p className="manifesto-lead">I'm interested in the difficult, satisfying middle between an idea and a thing people can actually use.</p>
            <p>That means looking beyond the screen. Understanding constraints. Choosing the right tools. Building the unglamorous foundations. Then shaping the experience until the whole thing feels obvious.</p>
            <div className="signature"><span className="signature-line" /> <span>ANIKET BANERJEE</span></div>
          </div>
        </div>
        <div className="principles-grid">
          {principles.map((item) => {
            const Icon = item.icon
            return <article className="principle" key={item.number}><div className="principle-top"><span>{item.number} / PRINCIPLE</span><Icon size={19} strokeWidth={1.5} /></div><h3>{item.title}</h3><p>{item.text}</p><span className="principle-index">{item.number}</span></article>
          })}
        </div>
      </section>

      <section className="featured section" id="featured">
        <div className="section-kicker"><span>02 / SELECTED WORK</span><span>ONE PROJECT. FULL ATTENTION.</span></div>
        <div className="featured-heading"><div><span className="featured-overline">FLAGSHIP PROJECT / 001</span><h2>Built around<br /><span>the player.</span></h2></div><p>A desktop product with a clear point of view: less friction between players and the worlds they want to create.</p></div>

        <article className="feature-card">
          <div className="feature-visual">
            <div className="product-window">
              <div className="window-top"><div className="window-brand"><span className="window-symbol">Z</span><span>ZYRO <small>CLIENT</small></span></div><div className="window-controls"><i /><i /><i /></div></div>
              <div className="window-body">
                <aside className="window-sidebar"><span className="side-active"><Layers3 size={13} /> Library</span><span><Command size={13} /> Instances</span><span><RadioTower size={13} /> Discover</span><div className="side-bottom">SETTINGS</div></aside>
                <div className="window-content"><div className="window-greeting"><div><small>YOUR WORKSPACE</small><strong>Ready when you are.</strong></div><span className="online-indicator"><i /> LOCAL</span></div><div className="instance-panel"><div className="instance-art"><div className="instance-sun" /><div className="instance-mountain mountain-one" /><div className="instance-mountain mountain-two" /><span>01</span></div><div className="instance-details"><small>LAST PLAYED INSTANCE</small><strong>Survival / 1.21</strong><span>Vanilla · Fabric ready</span><button type="button" tabIndex={-1}>LAUNCH <ArrowUpRight size={11} /></button></div></div><div className="window-lower"><div><small>YOUR LIBRARY</small><strong>Instances <span>03</span></strong></div><div><small>MOD COLLECTION</small><strong>Curated <span>↗</span></strong></div></div></div>
              </div>
              <div className="window-foot"><span>ZYRO CLIENT / PRODUCT DIRECTION</span><span>INTERFACE STUDY</span></div>
            </div>
            <div className="feature-stamp"><span>01</span><small>DESIGNED<br />TO FEEL<br />EFFORTLESS.</small></div>
            <div className="feature-caption">A PRODUCT, NOT JUST A LAUNCHER.</div>
          </div>
          <div className="feature-details">
            <div className="feature-title"><div><span className="project-type">DESKTOP SOFTWARE · IN DEVELOPMENT</span><h3>Zyro Client</h3></div><a className="round-link" href="https://zyro-client.pages.dev" target="_blank" rel="noreferrer" aria-label="Visit Zyro Client"><ArrowUpRight size={20} /></a></div>
            <p className="feature-description">A Minecraft launcher focused on a more deliberate experience: clean instance management, a thoughtful interface, and a player-first workflow.</p>
            <div className="feature-facts">{buildNotes.map(note => <div key={note.label}><small>{note.label}</small><span>{note.value}</span></div>)}</div>
            <div className="feature-links"><a href="https://zyro-client.pages.dev" target="_blank" rel="noreferrer">Explore Zyro Client <ArrowUpRight size={15} /></a><a href="https://github.com/buildwithaniket/zyro-client" target="_blank" rel="noreferrer">SOURCE REPOSITORY <Github size={14} /></a></div>
          </div>
        </article>
        <div className="work-note"><span>THE REST OF THE WORKBENCH</span><p>Experiments, prototypes, and ongoing explorations live in the repositories. I keep this space focused on the work I want to give the full case-study treatment.</p><a href="https://github.com/buildwithbanerjee?tab=repositories" target="_blank" rel="noreferrer">Browse all repositories <ArrowUpRight size={15} /></a></div>
      </section>

      <section className="approach section" id="approach">
        <div className="section-kicker"><span>03 / APPROACH</span><span>HOW I MOVE FROM IDEA TO BUILD</span></div>
        <div className="approach-heading"><h2>Make it clear.<br /><span>Make it work.</span></h2><p>Good engineering is a series of thoughtful decisions. The process should be as intentional as the outcome.</p></div>
        <div className="process-list">
          <article><span className="process-number">01</span><div><h3>Understand the problem</h3><p>Start with the actual friction, the user, and the constraints. Not a feature checklist.</p></div><span className="process-status"><Check size={13} /> CLARITY</span></article>
          <article><span className="process-number">02</span><div><h3>Design the system</h3><p>Choose the simplest architecture that can do the job and grow without unnecessary weight.</p></div><span className="process-status"><Check size={13} /> STRUCTURE</span></article>
          <article><span className="process-number">03</span><div><h3>Build, test, refine</h3><p>Make the details count. Test the real experience, fix the rough edges, and keep performance in view.</p></div><span className="process-status"><Check size={13} /> CRAFT</span></article>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-orbit" aria-hidden="true"><div /><div /></div>
        <div className="section-kicker"><span>04 / CONTACT</span><span>OPEN TO GOOD PROBLEMS</span></div>
        <div className="contact-main"><span className="contact-overline">HAVE SOMETHING INTERESTING IN MIND?</span><h2>Let's build<br /><span>what's next.</span></h2><a className="action-primary" href={`mailto:${email}?subject=Let's%20build%20something`}>Start a conversation <ArrowUpRight size={17} /></a></div>
        <div className="contact-aside"><span>NO DECK REQUIRED.</span><span>JUST A GOOD IDEA<br />AND A PLACE TO START.</span></div>
      </section>

      <footer className="footer">
        <a className="footer-identity" href="#home"><span className="identity-mark">A<span>/</span>B</span><span>ANIKET BANERJEE</span></a>
        <span className="footer-note">BUILT WITH CURIOSITY. FINISHED WITH INTENTION.</span>
        <div className="footer-socials"><a href="https://github.com/buildwithbanerjee" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href={`mailto:${email}`} aria-label="Email"><Mail size={17} /></a></div>
        <span className="footer-copy">© {new Date().getFullYear()} · ALL RIGHTS RESERVED</span>
      </footer>
    </main>
  )
}

export default App
