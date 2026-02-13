import React, { useState } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa';
import Logo from './Logo';
import './Navbar.css';

const Navbar = ({ toggleTheme, theme }) => {
    const [click, setClick] = useState(false);

    const handleClick = () => setClick(!click);
    const closeMobileMenu = () => setClick(false);

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="hero" smooth={true} duration={500} onClick={closeMobileMenu} style={{ cursor: 'pointer' }}>
                    <Logo />
                </Link>
                <div className="hamburger" onClick={handleClick}>
                    {click ? <FaTimes /> : <FaBars />}
                </div>
                <ul className={click ? 'nav-menu active' : 'nav-menu'}>
                    <li className="nav-item">
                        <Link to="hero" smooth={true} duration={500} className="nav-link" onClick={closeMobileMenu}>Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="about" smooth={true} duration={500} className="nav-link" onClick={closeMobileMenu}>About</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="skills" smooth={true} duration={500} className="nav-link" onClick={closeMobileMenu}>Skills</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="services" smooth={true} duration={500} className="nav-link" onClick={closeMobileMenu}>Services</Link>
                    </li>
                    {/* <li className="nav-item">
                        <Link to="projects" smooth={true} duration={500} className="nav-link" onClick={closeMobileMenu}>Projects</Link>
                    </li> */}
                    <li className="nav-item">
                        <Link to="contact" smooth={true} duration={500} className="nav-link" onClick={closeMobileMenu}>Contact</Link>
                    </li>
                    <li className="nav-item">
                        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
                            {theme === 'light' ? <FaMoon /> : <FaSun />}
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
