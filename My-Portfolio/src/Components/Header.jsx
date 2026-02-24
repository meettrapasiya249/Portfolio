  
  import React, { useState, useEffect } from 'react';
  import { FaBars, FaTimes, FaSun, FaMoon } from 'react-icons/fa';
  import './Header.css';

    const Header = ({ theme, toggleTheme }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
      const handleScroll = () => {
        setScrolled(window.scrollY > 50);
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
      setIsOpen(!isOpen);
    };

    const navLinks = [
      { name: 'Home', href: '#home' },
      { name: 'About', href: '#about' },
      { name: 'Projects', href: '#projects' },
      { name: 'Skills', href: '#skills' },
      { name: 'Contact', href: '#contact' },
    ];

    return (
      <header className={`header ${scrolled ? 'scrolled' : ''} ${theme}`}>
        <nav className="navbar">
          <div className="logo">
            <a href="#home">Meet<span style={{color: '#0077b6', marginLeft: '7px'}}>.</span></a>
          </div>

          <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="nav-link"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button className="theme-toggle" onClick={toggleTheme}>
              {theme === 'dark' ? <FaSun /> : <FaMoon />}
            </button>
            
            <div className="hamburger" onClick={toggleMenu}>
              {isOpen ? <FaTimes /> : <FaBars />}
            </div>
          </div>
        </nav>
      </header>
    );
  };

  export default Header;
  