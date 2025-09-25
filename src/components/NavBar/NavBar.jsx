import { useState } from 'react'
import './NavBar.css'

const NavBar = () => {
  const [icon, setIcon] = useState(false)

  return (
    <nav className='nav-container'>
        <div className='logo bg-orange-65'>
            <img src="/assets/imgs/Logo.svg" alt="logo" />
        </div>
        <ul className={icon ? 'nav-menu active' : 'nav-menu'}>
            <li className='bg-orange-95'><a className='grey-15' href="">Home</a></li>
            <li><a className='grey-15' href="">About Us</a></li>
            <li><a className='grey-15' href="">Academics</a></li>
            <li><a className='grey-15' href="">Admissions</a></li>
            <li><a className='grey-15' href="">Student Life</a></li>
            <li className='bg-orange-75'><a className='grey-15' href="">Contact</a></li>
        </ul>
        <button className='hamburger-icon bg-orange-95' onClick={() => setIcon(!icon)}><img src="/assets/imgs/hamburger-icon.svg" alt="hamburger-icon"/></button>
    </nav>
  )
}

export default NavBar
