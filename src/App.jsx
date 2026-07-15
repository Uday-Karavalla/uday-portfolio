import { useEffect, useState } from 'react'

const GitHub = 'https://github.com/Uday-Karavalla'
const LinkedIn = 'https://www.linkedin.com/in/uday-karavalla-69390a2ba/'

const Arrow = () => <span aria-hidden="true">↗</span>

const projects = [
  {
    title: 'AisleGo', label: 'FLAGSHIP · FULL-STACK', featured: true,
    description: 'A multi-supermarket marketplace connecting customers with local stores through one platform for product discovery, price comparison, ordering, payments, and delivery tracking.',
    points: ['Three role-based experiences', 'Store-isolated inventory and orders', 'Razorpay checkout', 'Automated cloud delivery'],
    stack: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'Docker'],
    href: `${GitHub}/AisleGo`
  },
  {
    title: 'FinShield', label: 'CYBERSECURITY LAB',
    description: 'A safe ransomware-response lab demonstrating detection, recovery points, guarded simulation, incident response, and one-click restoration through a SIEM-style dashboard.',
    stack: ['React', 'Node.js', 'Express', 'SQLite', 'Docker'],
    href: `${GitHub}/finshield-ransomware-response-lab`
  },
  {
    title: 'Mini SIEM Dashboard', label: 'SECURITY MONITORING',
    description: 'A lightweight monitoring pipeline that collects logs, detects brute-force patterns, stores alerts, and presents findings through a focused web dashboard.',
    stack: ['Python', 'Flask', 'SQLite'],
    href: `${GitHub}/Mini-SIEM-Dashboard`
  },
  {
    title: 'Resume Matcher', label: 'APPLIED AI',
    description: 'A practical resume analysis project that compares candidate profiles with role requirements to reveal alignment and focus job preparation.',
    stack: ['AI / NLP', 'Analysis', 'Role Matching'],
    href: `${GitHub}/Resume-Matcher-for-job-Roles`
  }
]

function App() {
  const [menu, setMenu] = useState(false)
  const [showResume, setShowResume] = useState(false)
  const [role, setRole] = useState('Full-Stack Developer')
  const resume = `${import.meta.env.BASE_URL}Uday-Resume.pdf`

  useEffect(() => {
    const roles = ['Full-Stack Developer', 'System Designer', 'Software Engineer', 'Security-Minded Builder']
    let i = 0
    const timer = setInterval(() => { i = (i + 1) % roles.length; setRole(roles[i]) }, 2300)
    const observer = new IntersectionObserver(items => items.forEach(item => item.isIntersecting && item.target.classList.add('show')), { threshold: .1 })
    document.querySelectorAll('.fade').forEach(el => observer.observe(el))
    return () => { clearInterval(timer); observer.disconnect() }
  }, [])

  return <>
    <header>
      <a className="logo" href="#home">KARAVALLA UDAYKIRAN</a>
      <button className="menu" aria-label="Toggle menu" onClick={() => setMenu(!menu)}>☰</button>
      <nav className={menu ? 'open' : ''}>
        {['About', 'Education', 'Projects', 'Skills', 'Contact'].map(x => <a key={x} onClick={() => setMenu(false)} href={`#${x.toLowerCase()}`}>{x}</a>)}
      </nav>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-inner fade">
          <h1>KARAVALLA UDAYKIRAN</h1>
          <h2>I’m a <span>{role}</span><i>|</i></h2>
          <p className="intro">I build complete web products—from responsive React interfaces and Spring Boot APIs to PostgreSQL data, secure payments, Docker, and automated cloud deployment.</p>
          <div className="actions"><button className="button solid" onClick={() => setShowResume(true)}>▣ View Full Resume</button><a className="button" href={resume} download>↓ Download Resume</a><a className="button" href={GitHub} target="_blank" rel="noreferrer">◉ GitHub</a><a className="button" href={LinkedIn} target="_blank" rel="noreferrer">in LinkedIn</a></div>
          <div className="status"><i/><span>Available for 2027 placement opportunities</span></div>
        </div>
        <div className="scroll">SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <section id="about" className="section fade">
        <div className="section-title"><h2>About Me</h2><i/></div>
        <div className="about-grid">
          <div className="glass"><p>I’m a Computer Science and Engineering student specializing in Artificial Intelligence at <strong>Madanapalle Institute of Technology & Science</strong>.</p><p>I enjoy taking products from an initial idea to a deployed application. My strongest work combines frontend development, backend architecture, relational database design, authentication, payments, security, and delivery automation.</p></div>
          <div className="quick-card"><span>QUICK PROFILE</span><dl><div><dt>Location</dt><dd>Madanapalle, India</dd></div><div><dt>Degree</dt><dd>B.Tech CSE — AI</dd></div><div><dt>Graduation</dt><dd>2027</dd></div><div><dt>Focus</dt><dd>Full-Stack Engineering</dd></div></dl></div>
        </div>
      </section>

      <section id="projects" className="section projects-section">
        <div className="section-title fade"><h2>Projects</h2><i/></div>
        <div className="project-list">
          {projects.map((p, index) => <article className={`project fade ${p.featured ? 'featured' : ''}`} key={p.title}>
            <div className="project-top"><span>{p.label}</span><b>0{index + 1}</b></div>
            <h3>{p.title}</h3><p>{p.description}</p>
            {p.points && <ul>{p.points.map(x => <li key={x}>{x}</li>)}</ul>}
            <div className="chips">{p.stack.map(x => <span key={x}>{x}</span>)}</div>
            <a href={p.href} target="_blank" rel="noreferrer">View source <Arrow/></a>
          </article>)}
        </div>
      </section>

      <section id="skills" className="section fade">
        <div className="section-title"><h2>Technical Skills</h2><i/></div>
        <div className="skill-grid">
          <div className="skill"><span>FRONTEND</span><h3>Interfaces</h3><p>React · TypeScript · JavaScript · HTML · CSS · Responsive Design</p></div>
          <div className="skill"><span>BACKEND</span><h3>Services</h3><p>Java · Spring Boot · Node.js · Express · Flask · REST APIs</p></div>
          <div className="skill"><span>DATA</span><h3>Persistence</h3><p>PostgreSQL · SQLite · SQL · Relational Modeling</p></div>
          <div className="skill"><span>DELIVERY</span><h3>DevOps</h3><p>Git · GitHub Actions · Docker · Render · CI/CD</p></div>
        </div>
      </section>

      <section id="education" className="section fade">
        <div className="section-title"><h2>Education</h2><i/></div>
        <div className="education-card"><div><span>2023 — 2027</span><h3>Bachelor of Technology</h3><p>Computer Science & Engineering — Artificial Intelligence</p></div><div><strong>Madanapalle Institute of Technology & Science</strong><p>Deemed to be University · Andhra Pradesh</p></div></div>
      </section>

      <section id="contact" className="section fade"><div className="section-title"><h2>Contact</h2><i/></div><div className="contact-card"><p>Open to software engineering, full-stack development, and 2027 placement opportunities.</p><div><a href="mailto:udayshahid@gmail.com">✉ udayshahid@gmail.com</a><a href={LinkedIn} target="_blank">in LinkedIn Profile</a><a href={GitHub} target="_blank">◉ GitHub Profile</a></div></div></section>
    </main>
    {showResume && <div className="resume-modal" role="dialog" aria-modal="true" aria-label="Resume viewer"><button className="close" onClick={() => setShowResume(false)}>×</button><div className="resume-window"><iframe title="Uday resume" src={resume}/><a className="button solid" href={resume} download>Download PDF</a></div></div>}
    <footer><span>&lt;UK /&gt;</span><p>Designed & built by Karavalla Udaykiran · 2026</p></footer>
  </>
}

export default App
