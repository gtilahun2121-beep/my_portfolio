import { motion } from 'framer-motion'
import './SkillsPage.css'

const groups = [
 ['Frontend',['React','Next.js','TypeScript','JavaScript','HTML','CSS']],
 ['Backend',['Node.js','Express.js']],
 ['Database',['PostgreSQL','MySQL','MongoDB','Prisma']],
 ['Programming',['JavaScript','TypeScript','Python']],
 ['Tools',['Git','GitHub','Docker','Postman']],
 ['Security',['JWT','bcrypt','API security']]
]

function SkillsPage(){return <main className="skills-page"><div className="container"><div className="skills-hero"><p>TECHNOLOGY / CAPABILITIES</p><h1>A practical full-stack toolkit.</h1></div><div className="skills-container">{groups.map(([category,skills],index)=><motion.section className="skill-category" key={category} initial={{opacity:0,y:20}}whileInView={{opacity:1,y:0}}viewport={{once:true}}transition={{delay:index*.05}}><header><h2>{category}</h2><span>{String(skills.length).padStart(2,'0')}</span></header><div>{skills.map(skill=><span key={skill}>{skill}</span>)}</div></motion.section>)}</div></div></main>}
export default SkillsPage
