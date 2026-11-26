import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import ThemeToggle from './ThemeToggle'
import './Navbar.css'

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)
  const token = localStorage.getItem('token')

  const handleLogout = () => { localStorage.removeItem('token'); localStorage.removeItem('user'); navigate('/admin/login') }
  const closeMenu = () => setIsOpen(false)
  const links = [['Home','/'],['About','/about'],['Skills','/skills'],['Projects','/projects'],['Experience','/about'],['Contact','/contact']]

  return (
    <header className="navbar">
      <div className="container nav-container">
        <Link to="/" className="nav-brand" onClick={closeMenu} aria-label="Getanew Tilahun home"><span>GT</span><b>Getanew.</b></Link>
        <nav className={`nav-menu ${isOpen ? 'open' : ''}`} aria-label="Primary navigation">
          {links.map(([label, path]) => <Link key={label} to={path} onClick={closeMenu} className={location.pathname === path ? 'active' : ''}>{label}</Link>)}
          {token && <button className="nav-admin" onClick={handleLogout}>Logout</button>}
        </nav>
        <div className="nav-actions"><ThemeToggle /><Link className="nav-contact" to="/contact">Let’s talk</Link><button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen} aria-label="Toggle navigation">{isOpen ? <FaTimes /> : <FaBars />}</button></div>
      </div>
    </header>
  )
}

export default Navbar
