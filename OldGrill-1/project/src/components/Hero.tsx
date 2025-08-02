import React from 'react';

const Hero: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">OLDGRILL</h1>
        <p className="hero-subtitle">Where flames meet flavor in perfect harmony</p>
        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={() => scrollToSection('menu')}>
            Explore Menu
          </button>
          <button className="btn btn-secondary" onClick={() => scrollToSection('reservation')}>
            Reserve Table
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;