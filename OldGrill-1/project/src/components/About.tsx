import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2>Our Story</h2>
          <p>Born from passion, perfected by fire</p>
        </div>
        <div className="about-content">
          <div className="about-text">
            <h3>The Art of Grilling</h3>
            <p>
              At Oldgrill, we believe that the best flavors come from the marriage of fire and fresh ingredients. 
              Our journey began with a simple vision: to create an authentic grilling experience that honors 
              traditional techniques while embracing modern culinary innovation.
            </p>
            <p>
              Every dish that leaves our kitchen carries the soul of our craft - from the carefully selected 
              cuts of meat to the locally sourced vegetables, each ingredient is treated with respect and 
              grilled to perfection over our signature charcoal flames.
            </p>
            <div className="about-stats">
              <div className="stat">
                <h4>12+</h4>
                <p>Years of Grilling Excellence</p>
              </div>
              <div className="stat">
                <h4>150+</h4>
                <p>Flame-Kissed Dishes</p>
              </div>
              <div className="stat">
                <h4>75K+</h4>
                <p>Satisfied Food Lovers</p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <img src="https://images.pexels.com/photos/1058277/pexels-photo-1058277.jpeg" alt="Grilling in Action" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;