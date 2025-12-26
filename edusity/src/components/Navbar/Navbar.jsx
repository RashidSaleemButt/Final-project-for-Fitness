import React, { useEffect, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import menu_icon from '../../assets/menu-icon.png'
import { Link } from 'react-scroll';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';


const Navbar = () => {
  const [Sticky, setSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      window.scrollY > 500 ? setSticky(true) : setSticky(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when a nav link is clicked (on mobile)
  const handleNavClick = () => setMenuOpen(false);

  const handleLogout = async () => {
    await logout();
    window.location.href = '/';
  };

  return (
    <>
      {/* Overlay for mobile menu */}
      <div
        className={`nav-overlay${menuOpen ? ' active' : ''}`}
        onClick={() => setMenuOpen(false)}
      ></div>
      <nav className={`container ${Sticky ? 'dark-nav' : ''}`}>
        <img src={logo} alt="" className='logo'  />
        <ul className={menuOpen ? 'nav-active' : ''}>
          <li><Link to='home' smooth={true} offset={0} duration={500} onClick={handleNavClick}>Home</Link></li>
          <li><Link to='program' smooth={true} offset={-260} duration={500} onClick={handleNavClick}>Program</Link></li>
          <li><Link to='about' smooth={true} offset={-150} duration={500} onClick={handleNavClick}>About</Link></li>
          <li><Link to='course' smooth={true} offset={-260} duration={500} onClick={handleNavClick}>Course</Link></li>
          <li><Link to='blog' smooth={true} offset={-260} duration={500} onClick={handleNavClick}>Blog</Link></li>
          <li><Link to='contact' smooth={true} offset={-260} duration={500} className='btn' onClick={handleNavClick}>Contact us</Link></li>
          
          {isAuthenticated() ? (
            <>
              <li><RouterLink to='/dashboard' style={{ textDecoration: 'none', color: 'inherit' }} onClick={handleNavClick}>Dashboard</RouterLink></li>
              {(user?.role === 'admin' || user?.role === 'developer') && (
                <li><RouterLink to='/admin' style={{ textDecoration: 'none', color: 'inherit' }} onClick={handleNavClick}>Admin</RouterLink></li>
              )}
              <li><button onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: 'inherit' }}>Logout</button></li>
            </>
          ) : (
            <>
              <li><RouterLink to='/login' style={{ textDecoration: 'none', color: 'inherit' }} onClick={handleNavClick}>Login</RouterLink></li>
              <li><RouterLink to='/register' className='btn' style={{ textDecoration: 'none' }} onClick={handleNavClick}>Sign Up</RouterLink></li>
            </>
          )}
        </ul>
        <img
          src={menu_icon}
          alt=''
          className='menu-icon'
          onClick={() => setMenuOpen(!menuOpen)}
        />
      </nav>
    </>
  )
}

export default Navbar



