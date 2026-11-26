import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaDownload, FaGithub, FaLinkedin, FaEnvelope, FaExternalLinkAlt, FaCodeBranch } from 'react-icons/fa'
import './HomePage.css'

const projects = [
  { id: 'qalnet', number: '01', title: 'QalNet', type: 'Digital Equb Platform', problem: 'Traditional Equb management lacks transparent, secure digital records.', description: 'A complete platform for user, contribution, cycle, and financial management with authenticated member workflows.', tech: ['React', 'Node.js', 'Express', 'PostgreSQL'], features: ['User management', 'Financial tracking', 'Authentication', 'REST APIs'], tone: 'violet' },
  { id: 'fitlif', number: '02', title: 'FitLif', type: 'Gym Management System', problem: 'Gyms need one reliable system for members, attendance, payments, and staff.', description: 'A membership operations platform with payment tracking, QR check-ins, and dedicated member and staff experiences.', tech: ['React', 'Node.js', 'MySQL', 'QR'], features: ['Memberships', 'Payment tracking', 'QR check-in', 'Staff portals'], tone: 'blue' },
  { id: 'fertilizer', number: '03', title: 'National Fertilizer Control', type: 'Distribution & Accountability', problem: 'Regional fertilizer distribution requires clear inventory and reporting controls.', description: 'A monitoring system for regional distribution, stock accountability, inventory movements, and operational reporting.', tech: ['React', 'Node.js', 'Database', 'Reporting'], features: ['Inventory', 'Regional tracking', 'Reporting', 'Accountability'], tone: 'cyan' }
]

function ProjectVisual({ project }) {
  return (
    <div className={`project-visual visual-${project.tone}`}>
      <div className="visual-browser"><span /><span /><span /></div>
      <div className="visual-sidebar"><i /><i /><i /><i /></div>
      <div className="visual-main">
        <div className="visual-heading" /><div className="visual-heading short" />
        <div className="visual-chart"><b /><b /><b /><b /><b /></div>
        <div className="visual-cards"><i /><i /><i /></div>
      </div>
    </div>
  )
}

function HomePage() {
  const [repos, setRepos] = useState([])

  useEffect(() => {
    fetch('https://api.github.com/users/gtilahun2121-beep/repos?sort=updated&per_page=6')
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('GitHub unavailable')))
      .then((data) => setRepos(data.filter((repo) => !repo.fork).slice(0, 3)))
      .catch(() => setRepos([]))
  }, [])

  return (
    <main className="portfolio-home">
      <section className="hero-section" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="container hero-layout">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="status-pill"><span /> Available for opportunities</div>
            <p className="hero-kicker">GETANEW TILAHUN · FULL-STACK DEVELOPER</p>
            <h1>I build <span>digital products</span> that solve real problems.</h1>
            <p className="hero-lead">Computer Science student and full-stack developer focused on thoughtful interfaces, dependable backend systems, and software built for real users.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/projects">Explore my work <FaArrowRight /></Link>
              <a className="button button-secondary" href="/MY-CV.pdf" download="Getanew_Tilahun_CV.pdf"><FaDownload /> Download CV</a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/gtilahun2121-beep" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a href="https://www.linkedin.com/in/getanew-" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href="mailto:gtilahun2121@gmail.com" aria-label="Email"><FaEnvelope /></a>
            </div>
          </motion.div>
          <motion.div className="hero-profile" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
            <div className="profile-frame"><img src="/profile.jpg" alt="Getanew Tilahun" /><div className="profile-tag"><span>●</span> Building in Bahir Dar</div></div>
            <div className="code-card"><div className="code-dots"><i /><i /><i /></div><pre><code><span>const</span> developer = {'{'}{`\n`}  craft: <b>'purposeful'</b>,{`\n`}  stack: <b>'full-stack'</b>{`\n`}{'}'}</code></pre></div>
          </motion.div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="container">
          <div className="section-heading"><p>01 / ABOUT</p><h2>Engineering with clarity, curiosity, and intent.</h2></div>
          <div className="about-layout">
            <p className="about-lead">I turn complex workflows into usable, maintainable digital experiences.</p>
            <div className="about-copy"><p>My journey began with curiosity about how software works and grew into a commitment to building applications that address practical needs. I study Computer Science at Bahir Dar University and build across the React, Node.js, and database ecosystem.</p><p>I care about clean architecture, strong authentication, responsive interfaces, and the details that make a product feel reliable. My goal is to keep learning, contribute to meaningful software, and grow as an engineer through difficult, real-world problems.</p></div>
          </div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="container">
          <div className="section-heading"><p>02 / STACK</p><h2>Tools I use to build.</h2></div>
          <div className="skill-grid">
            {[['Frontend', ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS']], ['Backend', ['Node.js', 'Express.js']], ['Database', ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma']], ['Programming', ['JavaScript', 'TypeScript', 'Python']], ['Tools', ['Git', 'GitHub', 'Docker', 'Postman']], ['Security', ['JWT', 'bcrypt', 'API security']]].map(([name, items]) => (
              <motion.article key={name} className="skill-panel" whileHover={{ y: -5 }}>
                <div className="skill-panel-head"><span>{name}</span><b>{String(items.length).padStart(2, '0')}</b></div>
                <div className="skill-tags">{items.map((item) => <span key={item}>{item}</span>)}</div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="container">
          <div className="section-heading project-heading"><div><p>03 / SELECTED WORK</p><h2>Built for meaningful workflows.</h2></div><Link to="/projects">View all projects <FaArrowRight /></Link></div>
          <div className="featured-projects">
            {projects.map((project, index) => (
              <motion.article className="featured-project" key={project.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.08 }}>
                <ProjectVisual project={project} />
                <div className="project-info"><div className="project-number">{project.number} / {project.type}</div><h3>{project.title}</h3><p className="project-problem"><strong>Problem.</strong> {project.problem}</p><p>{project.description}</p><div className="project-tech">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div><Link className="text-link" to={`/projects/${project.id}`}>View details <FaArrowRight /></Link></div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section github-section" id="github">
        <div className="container">
          <div className="section-heading github-heading"><div><p>04 / OPEN SOURCE</p><h2>Recent GitHub work</h2></div><a href="https://github.com/gtilahun2121-beep" target="_blank" rel="noreferrer">Open GitHub <FaExternalLinkAlt /></a></div>
          {repos.length > 0 ? <div className="repo-grid">{repos.map((repo) => <a className="repo-card" href={repo.html_url} target="_blank" rel="noreferrer" key={repo.id}><div><FaCodeBranch /><span>{repo.language || 'Repository'}</span></div><h3>{repo.name}</h3><p>{repo.description || 'A public repository maintained by Getanew Tilahun.'}</p><b>View repository <FaArrowRight /></b></a>)}</div> : <div className="repo-fallback"><p>GitHub repository data is unavailable right now.</p><a href="https://github.com/gtilahun2121-beep" target="_blank" rel="noreferrer">Visit the GitHub profile <FaArrowRight /></a></div>}
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="container">
          <div className="section-heading"><p>05 / JOURNEY</p><h2>Education & development.</h2></div>
          <div className="journey-grid"><article><span>EDUCATION</span><h3>BSc in Computer Science</h3><p>Bahir Dar University</p><small>2022 — Present</small></article><article><span>FOCUS</span><h3>Full-Stack Development</h3><p>Web applications, APIs, databases, and responsive interfaces.</p><small>Ongoing</small></article><article><span>CERTIFICATIONS</span><h3>Technical learning</h3><p>CCNA, Artificial Intelligence, Data Analysis, and Android Development.</p><small>Verified portfolio information</small></article></div>
        </div>
      </section>

      <section className="contact-banner" id="contact"><div className="container"><div><p>HAVE A PROJECT OR OPPORTUNITY?</p><h2>Let’s build something useful.</h2></div><Link className="button button-primary" to="/contact">Start a conversation <FaArrowRight /></Link></div></section>
    </main>
  )
}

export default HomePage
