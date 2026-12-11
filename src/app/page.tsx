'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { FaArrowDown, FaArrowRight, FaExternalLinkAlt, FaCode, FaDatabase, FaGithub, FaLayerGroup, FaLinkedin, FaEnvelope, FaBars, FaTimes, FaTerminal } from 'react-icons/fa'

const projects = [
  { number: '01', name: 'QalNet', title: 'Digital Equb Management System', category: 'FINTECH · FULL STACK', description: 'A digital financial management platform modernizing traditional Equb operations with secure authentication and clear financial tracking.', stack: ['React', 'Node.js', 'MongoDB', 'REST API'], gradient: 'project-violet', mark: 'Q', github: '' },
  { number: '02', name: 'FitLif', title: 'Gym Management System', category: 'HEALTH & FITNESS · FULL STACK', description: 'A complete gym platform for membership, payments, attendance, QR check-in, and role-based dashboards.', stack: ['React', 'Node.js', 'PostgreSQL', 'Express.js'], gradient: 'project-cyan', mark: 'F', github: '' },
  { number: '03', name: 'AgriFlow', title: 'Smart Fertilizer Distribution', category: 'AGRI-TECH · FULL STACK', description: 'A digital platform improving fertilizer distribution through farmer registration, inventory, warehouse operations, and tracking.', stack: ['React', 'Node.js', 'Database Management'], gradient: 'project-orange', mark: 'A', github: '' },
]
const skills = [
  { title: 'Frontend', icon: FaCode, items: ['React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { title: 'Backend', icon: FaTerminal, items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'] },
  { title: 'Database', icon: FaDatabase, items: ['MongoDB', 'PostgreSQL', 'SQL'] },
  { title: 'Tools & DevOps', icon: FaLayerGroup, items: ['Git', 'GitHub', 'Docker', 'Postman', 'VS Code'] },
]
const timeline = [
  { date: 'ACADEMIC FOUNDATION', title: 'Computer Science Undergraduate', detail: 'Studying core computer science concepts and applying them through hands-on software projects.', icon: '01' },
  { date: 'PROJECT EXPERIENCE', title: 'Full-Stack Application Development', detail: 'Building practical web applications across frontend interfaces, backend services, and data management.', icon: '02' },
  { date: 'CURRENT FOCUS', title: 'Continuous Technical Growth', detail: 'Deepening my understanding of backend engineering, software architecture, and AI integration.', icon: '03' },
]

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const nav = [['Home', '#home'], ['About', '#about'], ['Work', '#work'], ['Skills', '#skills'], ['Experience', '#experience'], ['Contact', '#contact']]
  useEffect(() => {
    const sections = nav.map(([, href]) => document.querySelector(href)).filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, .2, .5] })
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  return <main className="portfolio-shell">
    <nav className="portfolio-nav" aria-label="Main navigation">
      <a className="brand" href="#home"><span className="brand-mark">GT</span><span><strong>GETANEW TILAHUN</strong><small>SOFTWARE DEVELOPER</small></span></a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <FaTimes /> : <FaBars />}</button>
      <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>{nav.map(([label, href]) => <a key={label} href={href} aria-current={activeSection === href.slice(1) ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}</div>
    </nav>

    <section id="home" className="hero section-wrap">
      <div className="hero-copy"><div className="eyebrow"><span className="status-dot" /> OPEN TO OPPORTUNITIES</div>
        <h1>Building digital solutions<br />that solve <span className="gradient-text">real-world<br className="desktop-break" /> problems.</span></h1>
        <p className="hero-description">I&apos;m a Computer Science undergraduate and Full-Stack Developer passionate about building scalable applications, intelligent systems, and practical digital solutions.</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">View my projects <FaArrowRight/></a><a className="button button-quiet" href="/contact">Let&apos;s talk <FaExternalLinkAlt/></a></div>
        <div className="social-row"><a href="https://github.com/gtilahun2121-beep" target="_blank" rel="noreferrer"><FaGithub/> GitHub</a><a href="https://www.linkedin.com/in/getanew-tilahun-55650b401/" target="_blank" rel="noreferrer"><FaLinkedin/> LinkedIn</a><a href="mailto:gtilahun2121@gmail.com"><FaEnvelope/> Email</a></div>
      </div>
      <div className="hero-visual"><div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/><div className="profile-card"><div className="profile-top"><span>GETANEW TILAHUN</span><span className="profile-live">● AVAILABLE</span></div><div className="profile-monogram">GT</div><div className="profile-caption"><span>FULL-STACK DEVELOPER</span><span>ETHIOPIA · BUILDING FOR THE WORLD</span></div><div className="profile-code"><span>const</span> purpose = <b>&quot;solve real problems&quot;</b></div></div><div className="float-chip chip-code"><FaCode/> Full-stack</div><div className="float-chip chip-ai">✳ &nbsp;AI curious</div></div>
      <a className="scroll-cue" href="#work"><span>SCROLL TO EXPLORE</span><FaArrowDown/></a>
    </section>

    <section id="work" className="section-wrap work-section"><div className="section-heading"><div><div className="eyebrow">SELECTED WORK <span className="heading-line"/></div><h2>Projects with <span className="gradient-text">purpose.</span></h2></div><p>Real-world challenges, thoughtful engineering, and useful digital products.</p></div>
      <div className="project-grid">{projects.map((project, i) => <motion.article key={project.number} className="project-card" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .45, delay: i * .08 }}><div className={`project-art ${project.gradient}`}><span className="project-art-index">PROJECT / {project.number}</span><span className="project-art-mark">{project.mark}</span><span className="project-art-label">{project.name}</span><div className="art-grid"/></div><div className="project-content"><div className="project-category">{project.category}</div><h3>{project.title}</h3><p>{project.description}</p><div className="tech-list">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div><div className="project-actions"><span className="project-status"><i/> IN DEVELOPMENT</span><span className="project-links"><a href="#contact" aria-label={`Ask about ${project.name}`}><FaGithub/></a><a href="#contact" aria-label={`Ask about ${project.name}`}><FaExternalLinkAlt/></a></span></div></div></motion.article>)}</div>
    </section>

    <section id="about" className="about-section"><div className="section-wrap about-grid"><div><div className="eyebrow">A LITTLE ABOUT ME <span className="heading-line"/></div><h2>Curious by nature.<br/><span className="gradient-text">Builder by choice.</span></h2><p className="about-lead">I&apos;m Getanew, a Computer Science undergraduate drawn to the craft of making useful software.</p><p className="muted-copy">From interface to database, I enjoy understanding how the pieces fit together. I approach problems by listening first, breaking complexity into clear steps, and building solutions people can rely on. I&apos;m working toward a career in software engineering, with a growing interest in intelligent systems.</p><a className="text-link" href="#contact">Have a project in mind? <FaArrowRight/></a></div><div className="about-focus"><div className="focus-label">AREAS I&apos;M EXPLORING</div>{['Full-Stack Development', 'Backend Engineering', 'Database Management', 'Software Architecture', 'Artificial Intelligence'].map((x, i) => <div className="focus-item" key={x}><span className="focus-number">0{i + 1}</span><span>{x}</span><FaExternalLinkAlt/></div>)}</div></div></section>

    <section id="skills" className="section-wrap skills-section"><div className="section-heading"><div><div className="eyebrow">TOOLS OF THE TRADE <span className="heading-line"/></div><h2>My technical <span className="gradient-text">toolkit.</span></h2></div><p>A practical stack for designing, building, and shipping full-stack products.</p></div><div className="skills-grid">{skills.map((group, i) => <motion.div key={group.title} className="skill-card" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}><div className="skill-icon"><group.icon size={19}/></div><h3>{group.title}</h3><div className="skill-items">{group.items.map(item => <span key={item}>{item}</span>)}</div></motion.div>)}</div></section>

    <section id="experience" className="experience-section"><div className="section-wrap experience-grid"><div className="experience-intro"><div className="eyebrow">EXPERIENCE & LEARNING <span className="heading-line"/></div><h2>Built through <span className="gradient-text">curiosity.</span></h2><p className="muted-copy">My path is taking shape through computer science study, independent learning, and the process of turning ideas into working software.</p><div className="experience-note"><span className="note-mark">✳</span><span>Always learning. Always building.</span></div></div><div className="timeline">{timeline.map((item) => <article className="timeline-item" key={item.title}><div className="timeline-marker">{item.icon}</div><div className="timeline-entry"><span className="timeline-date">{item.date}</span><h3>{item.title}</h3><p>{item.detail}</p></div></article>)}</div></div></section>

    <section id="contact" className="contact-section section-wrap"><div className="contact-panel"><div className="contact-copy"><div className="eyebrow">YOUR NEXT IDEA STARTS HERE</div><h2>Let&apos;s make<br/><span className="gradient-text">something matter.</span></h2><p>Have a question, an idea, or an opportunity? I&apos;d be glad to hear from you.</p><a className="button button-primary" href="/contact">Get in touch <FaArrowRight/></a></div><div className="contact-links"><span>FIND ME ONLINE</span><a href="mailto:gtilahun2121@gmail.com"><FaEnvelope/> gtilahun2121@gmail.com <FaExternalLinkAlt/></a><a href="https://github.com/gtilahun2121-beep" target="_blank" rel="noreferrer"><FaGithub/> GitHub <FaExternalLinkAlt/></a><a href="https://www.linkedin.com/in/getanew-tilahun-55650b401/" target="_blank" rel="noreferrer"><FaLinkedin/> LinkedIn <FaExternalLinkAlt/></a><Link href="/contact">Contact form <FaExternalLinkAlt/></Link></div></div></section>
    <footer className="portfolio-footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">GT</span><span><strong>GETANEW TILAHUN</strong><small>SOFTWARE DEVELOPER</small></span></a><span>Designed with intention · © {new Date().getFullYear()} Getanew Tilahun</span><a href="#home">BACK TO TOP ↑</a></footer>
  </main>
}
