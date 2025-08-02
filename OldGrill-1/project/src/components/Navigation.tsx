import React, { useState, useEffect } from 'react';

const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="navbar" style={{ background: scrolled ? 'rgba(44, 44, 44, 0.98)' : 'rgba(44, 44, 44, 0.95)' }}>
      <div className="nav-container">
        <div className="nav-logo">
          <h2>Oldgrill</h2>
        </div>
        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li><span className="nav-link" onClick={() => scrollToSection('hero')}>Home</span></li>
          <li><span className="nav-link" onClick={() => scrollToSection('about')}>About Us</span></li>
          <li><span className="nav-link" onClick={() => scrollToSection('menu')}>Menu</span></li>
          <li><span className="nav-link" onClick={() => scrollToSection('gallery')}>Gallery</span></li>
          <li><span className="nav-link" onClick={() => scrollToSection('reservation')}>Reservation</span></li>
          <li><span className="nav-link" onClick={() => scrollToSection('location')}>Location</span></li>
          <li><span className="nav-link" onClick={() => scrollToSection('blog')}>Blog</span></li>
        </ul>
        <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;