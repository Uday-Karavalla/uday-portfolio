import { useEffect, useState } from 'react'

const Arrow = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
const External = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M10 14 19 5M19 13v6H5V5h6" /></svg>
const Github = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 22v-4c.1-1-.3-2-1-2.5 3.3-.4 6.8-1.6 6.8-7.3A5.7 5.7 0 0 0 19.3 4a5.3 5.3 0 0 0-.1-4S18 0 15 1.5a14 14 0 0 0-7 0C5 0 3.8 0 3.8 0a5.3 5.3 0 0 0-.1 4 5.7 5.7 0 0 0-1.5 4.2c0 5.7 3.5 7 6.8 7.3-.6.5-1 1.3-1 2.2V22M8 19c-3 .9-3-1.5-4-2" /></svg>

const projects = [
  {
    number: '02', type: 'Cybersecurity lab', title: 'FinShield',
    tagline: 'A safe ransomware-response simulation and recovery lab.',
    body: 'A full-stack defensive security lab that detects a guarded burst of file activity, creates high-severity alerts, guides incident response, and restores generated dummy files from protected recovery points.',
    stack: ['React', 'Node.js', 'Express', 'SQLite', 'Docker'],
    href: 'https://github.com/Uday-Karavalla/finshield-ransomware-response-lab', visual: 'shield'
  },
  {
    number: '03', type: 'Security monitoring', title: 'Mini SIEM Dashboard',
    tagline: 'From raw logs to actionable security alerts.',
    body: 'A lightweight SIEM pipeline that collects logs, detects brute-force activity, stores alerts, and surfaces findings through a focused web monitoring dashboard.',
    stack: ['Python', 'Flask', 'SQLite', 'HTML'],
    href: 'https://github.com/Uday-Karavalla/Mini-SIEM-Dashboard', visual: 'siem'
  },
  {
    number: '04', type: 'Applied AI', title: 'Resume Matcher',
    tagline: 'Connecting candidate profiles with relevant job roles.',
    body: 'A practical resume analysis project that compares candidate information with role requirements to reveal alignment and help focus job preparation.',
    stack: ['AI / NLP', 'Resume Analysis', 'Role Matching'],
    href: 'https://github.com/Uday-Karavalla/Resume-Matcher-for-job-Roles', visual: 'match'
  }
]

function ProjectVisual({ kind }) {
  if (kind === 'shield') return <div className="project-visual shield-visual"><div className="mini-top"><span>FINSHIELD / OVERVIEW</span><i>LIVE</i></div><div className="alert-card"><span>HIGH SEVERITY</span><strong>Rapid file activity detected</strong><small>4 events · vault protected</small></div><div className="metric-row"><b>01<small>Active alert</small></b><b>06<small>Response steps</small></b><b>01<small>Recovery point</small></b></div><div className="event-lines"><i/><i/><i/></div></div>
  if (kind === 'siem') return <div className="project-visual siem-visual"><div className="terminal"><span>$ monitor --source logs.txt</span><span className="green">✓ collector active</span><span className="red">! brute force pattern found</span><span>→ alert stored in alerts.db</span></div><div className="pulse"><i/><i/><i/><i/><i/></div></div>
  return <div className="project-visual match-visual"><div className="paper"><i/><i/><i/><i/><i/></div><div className="match-ring"><strong>82</strong><small>role match</small></div><div className="role-chip">Software Engineer</div></div>
}

function App() {
  const [menu, setMenu] = useState(false)
  const resumeUrl = `${import.meta.env.BASE_URL}Uday-Resume.pdf`
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')), { threshold: .12 })
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const close = () => setMenu(false)
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header>
      <a className="brand" href="#top" aria-label="Uday home">UK<span>.</span></a>
      <nav className={menu ? 'open' : ''} aria-label="Main navigation">
        <a onClick={close} href="#about">About</a><a onClick={close} href="#work">Work</a><a onClick={close} href="#skills">Skills</a><a onClick={close} href="#contact">Contact</a>
        <a onClick={close} className="nav-resume" href={resumeUrl} target="_blank">Resume <External /></a>
      </nav>
      <button className="menu" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Toggle navigation"><span/><span/></button>
    </header>

    <main id="main">
      <section className="hero" id="top">
        <div className="hero-copy reveal">
          <p className="eyebrow"><i/> Karavalla Udaykiran · Full-Stack Developer</p>
          <h1>I build software that’s ready for the <em>real world.</em></h1>
          <p className="lede">B.Tech CSE–AI student building production-style applications across React interfaces, Spring Boot APIs, PostgreSQL data, payments, security, and cloud delivery.</p>
          <div className="hero-actions"><a className="button primary" href="#work">Explore my work <Arrow /></a><a className="button text-link" href="https://github.com/Uday-Karavalla" target="_blank" rel="noreferrer"><Github /> GitHub</a></div>
        </div>
        <div className="hero-side reveal">
          <div className="orbit"><div className="monogram">UK</div><span className="orbit-dot one"/><span className="orbit-dot two"/><span className="orbit-label l1">Frontend</span><span className="orbit-label l2">Backend</span><span className="orbit-label l3">DevOps</span></div>
          <div className="availability"><i/><span><small>Currently</small>Open to 2027 placements</span></div>
        </div>
        <div className="hero-meta"><span>Based in Madanapalle, India</span><span>React · Spring Boot · PostgreSQL</span><span>Available for 2027 placements</span></div>
      </section>

      <section className="recruiter-snapshot" aria-label="Recruiter snapshot">
        <div className="snapshot-title"><span>Recruiter snapshot</span><p>The essentials, at a glance.</p></div>
        <div><small>Target role</small><strong>Software Engineer<br/>Full-Stack Developer</strong></div>
        <div><small>Flagship build</small><strong>AisleGo<br/>Multi-store marketplace</strong></div>
        <div><small>Engineering range</small><strong>UI → API → Data<br/>CI/CD → Cloud</strong></div>
        <div><small>Graduation</small><strong>B.Tech CSE–AI<br/>Expected 2027</strong></div>
      </section>

      <section className="about section" id="about">
        <div className="section-label reveal"><span>01</span> About</div>
        <div className="about-grid">
          <h2 className="reveal">From an initial idea to a <em>deployed application.</em></h2>
          <div className="about-copy reveal"><p>I’m a full-stack developer who enjoys understanding the whole system—not just one layer of it. My work moves from responsive interfaces and API design to relational data, authentication, payments, and automated delivery.</p><p>I’m especially drawn to problems where thoughtful architecture makes a product simpler and safer for the people using it.</p><a className="inline-link" href="#contact">Let’s connect <Arrow /></a></div>
        </div>
        <div className="principles reveal"><div><strong>01</strong><span><b>Think in systems</b>Understand how every layer affects the next.</span></div><div><strong>02</strong><span><b>Build for people</b>Make complex workflows feel straightforward.</span></div><div><strong>03</strong><span><b>Ship responsibly</b>Test, automate, secure, and document.</span></div></div>
      </section>

      <section className="work section" id="work">
        <div className="section-label reveal"><span>02</span> Selected work</div>
        <div className="work-heading reveal"><h2>Projects with <em>purpose.</em></h2><p>Product engineering, defensive security, and applied AI—built to solve concrete problems.</p></div>

        <article className="featured reveal">
          <div className="featured-copy"><div className="project-kicker"><span>01</span> Flagship project</div><h3>AisleGo</h3><h4>One marketplace.<br/>Multiple local supermarkets.</h4><p>A multi-supermarket commerce platform where customers discover nearby stores, compare products, order from a chosen supermarket, and track delivery—all through one experience.</p><div className="role-note"><b>My role</b><span>Full-Stack Developer & System Designer</span></div><div className="tags">{['React', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'Razorpay', 'Docker'].map(x => <span key={x}>{x}</span>)}</div><a className="button dark" href="https://github.com/Uday-Karavalla/AisleGo" target="_blank" rel="noreferrer">View source <External /></a></div>
          <div className="aislego-frame" aria-label="Stylized preview of the AisleGo application"><div className="browser"><i/><i/><i/><span>aislego.app</span></div><div className="app-nav"><b><i>A</i> AisleGo</b><span>Home &nbsp; Stores &nbsp; Cart &nbsp; Orders</span></div><div className="app-hero"><div><small>★ YOUR NEIGHBOURHOOD SUPERMARKETS, ONLINE</small><strong>Groceries you trust.<em>Savings you can see.</em></strong><p>Shop real local supermarkets, all in one simple order.</p><button>Find stores near me</button></div><div className="grocery-grid"><i>🥬</i><i>🥛</i><i>🍓</i></div></div><div className="app-cats"><span>🥕 Fresh vegetables</span><span>🍎 Fruits</span><span>🥖 Bakery</span></div></div>
        </article>

        <div className="challenge reveal"><div><span>The engineering challenge</span><h3>Multi-store scale.<br/>Single-store consistency.</h3></div><p>The central design problem was supporting independent supermarkets while ensuring every cart and order belonged to exactly one store. Tenant-aware data relationships, role-based authorization, inventory isolation, and explicit order rules keep the system consistent without fragmenting the customer experience.</p></div>

        <div className="project-grid">{projects.map(p => <article className="project-card reveal" key={p.title}><ProjectVisual kind={p.visual}/><div className="project-card-body"><div className="project-kicker"><span>{p.number}</span> {p.type}</div><h3>{p.title}</h3><h4>{p.tagline}</h4><p>{p.body}</p><div className="tags">{p.stack.map(x => <span key={x}>{x}</span>)}</div><a href={p.href} target="_blank" rel="noreferrer" aria-label={`View ${p.title} on GitHub`}>View project <Arrow /></a></div></article>)}</div>
      </section>

      <section className="skills section" id="skills">
        <div className="section-label reveal"><span>03</span> Capabilities</div><div className="skills-intro reveal"><h2>Tools I use to turn ideas into <em>working software.</em></h2><p>I choose technology for the problem—not the other way around.</p></div>
        <div className="skill-list reveal"><div><span>01</span><h3>Frontend</h3><p>React · TypeScript · JavaScript · HTML · CSS · Responsive UI</p></div><div><span>02</span><h3>Backend</h3><p>Java · Spring Boot · Node.js · Express · Flask · REST APIs</p></div><div><span>03</span><h3>Data & systems</h3><p>PostgreSQL · SQLite · Relational design · Authentication · RBAC</p></div><div><span>04</span><h3>Delivery</h3><p>Git · GitHub Actions · Docker · Render · CI/CD</p></div></div>
      </section>

      <section className="education section"><div className="section-label reveal"><span>04</span> Education</div><div className="edu-card reveal"><div><span>2023 — 2027</span><h2>Bachelor of Technology</h2><p>Computer Science & Engineering — Artificial Intelligence</p></div><div><strong>Madanapalle Institute of<br/>Technology & Science</strong><span>Deemed to be University</span><span>Madanapalle, Andhra Pradesh</span></div></div></section>

      <section className="contact section" id="contact"><p className="eyebrow reveal"><i/> Available for placement opportunities</p><h2 className="reveal">Have an opportunity?<br/><em>Let’s talk.</em></h2><p className="contact-copy reveal">I’m preparing for 2027 software engineering placements and always happy to discuss full-stack development, security-minded systems, and useful products.</p><a className="email reveal" href="mailto:udayshahid@gmail.com">udayshahid@gmail.com <Arrow /></a><div className="socials reveal"><a href="https://github.com/Uday-Karavalla" target="_blank" rel="noreferrer">GitHub <External /></a><a href="https://www.linkedin.com/in/uday-karavalla-69390a2ba/" target="_blank" rel="noreferrer">LinkedIn <External /></a><a href={resumeUrl} target="_blank">Resume <External /></a></div></section>
    </main>
    <footer><a className="brand" href="#top">UK<span>.</span></a><p>Designed & built by Karavalla Udaykiran.</p><a href="#top">Back to top ↑</a></footer>
  </>
}

export default App
