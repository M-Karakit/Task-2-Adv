import { useState } from 'react'
import './NavBar.css'
import { Link, useLocation } from 'react-router-dom'

const NavBar = () => {
  const [icon, setIcon] = useState(false)
  const closeMenu = () => setIcon(false)
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/academic', label: 'Academics' },
    { path: '/admissions', label: 'Admissions' },
    { path: '/student', label: 'Student Life' },
    { path: '/contact', label: 'Contact' }
  ]

  return (
    <nav className='nav-container'>
        <div className='logo bg-orange-65'>
            <img src="/assets/imgs/Logo.svg" alt="logo" />
        </div>
        <ul className={icon ? 'nav-menu active' : 'nav-menu'}>
            {navItems.map(({ path, label }) => (
              <li key={path} className={location.pathname === path && 'bg-orange-95'}>
                <Link className='grey-15 line-height-150' to={path} onClick={closeMenu}>{label}</Link>
              </li>
            ))}
        </ul>
        <button className='hamburger-icon bg-orange-95' onClick={() => setIcon(!icon)}>
          <img src="/assets/imgs/hamburger-icon.svg" alt="hamburger-icon"/>
        </button>
    </nav>
  )
}

export default NavBar