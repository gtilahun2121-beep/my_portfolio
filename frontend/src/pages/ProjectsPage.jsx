import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import './ProjectsPage.css'

const projects = [
  { id:'qalnet', title:'QalNet', type:'Digital Equb Platform', shortDesc:'Transparent digital management for traditional Ethiopian Equb groups.', description:'A digital Equb platform covering user management, financial management, authentication and authorization, backend APIs, and database integration.', technologies:['React','Node.js','Express','Database'], tone:'violet' },
  { id:'fitlif', title:'FitLif', type:'Gym Management System', shortDesc:'A connected operations platform for modern gyms.', description:'A gym management system for memberships, payment tracking, attendance, QR-based check-in, and separate member and staff workflows.', technologies:['React','Node.js','MySQL','QR'], tone:'blue' },
  { id:'fertilizer', title:'National Fertilizer Distribution and Control', type:'National Operations System', shortDesc:'Monitoring distribution, inventory, regions, and accountability.', description:'A distribution monitoring and control system for inventory management, regional tracking, reporting, and operational accountability.', technologies:['React','Node.js','Database','Reporting'], tone:'cyan' }
]

function ProjectsPage() {
  const [search,setSearch] = useState('')
  const filtered = projects.filter(p => `${p.title} ${p.description} ${p.technologies.join(' ')}`.toLowerCase().includes(search.toLowerCase()))
  return <main className="projects-page"><div className="container"><div className="projects-hero"><p>SELECTED PROJECTS / 03</p><h1>Real systems,<br/>built to be useful.</h1><div className="search-bar"><input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search projects or technology" aria-label="Search projects" /></div></div>{filtered.length ? <div className="projects-grid">{filtered.map(project => <article className="project-card" key={project.id}><Link to={`/projects/${project.id}`} className="project-card-visual"><div className={`project-screen screen-${project.tone}`}><div className="project-screen-bar"><i/><i/><i/></div><div className="project-screen-grid"><aside/><main><b/><b/><div><i/><i/><i/></div></main></div></div></Link><div className="project-card-content"><p>{project.type}</p><h2>{project.title}</h2><span>{project.shortDesc}</span><div className="tech-tags">{project.technologies.map(t => <b key={t}>{t}</b>)}</div><Link to={`/projects/${project.id}`} className="project-view">View details <FaArrowRight /></Link></div></article>)}</div> : <div className="no-projects">No projects match your search.</div>}</div></main>
}
export default ProjectsPage
