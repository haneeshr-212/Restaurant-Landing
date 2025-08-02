import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2>About Oldgrill</h2>
          <p>A culinary journey through tradition and innovation</p>
        </div>
        <div className="about-content">
          <div className="about-text">
            <h3>Our Story</h3>
            <p>
              Established in the heart of Hyderabad, Oldgrill brings together the rich flavors of traditional cuisine with modern culinary techniques. Our commitment to quality ingredients and exceptional service has made us a beloved destination for food enthusiasts.
            </p>
            <p>
              From our signature grilled specialties to our carefully curated wine selection, every aspect of your dining experience is crafted with passion and attention to detail.
            </p>
            <div className="about-stats">
              <div className="stat">
                <h4>15+</h4>
                <p>Years of Excellence</p>
              </div>
              <div className="stat">
                <h4>200+</h4>
                <p>Menu Items</p>
              </div>
              <div className="stat">
                <h4>50K+</h4>
                <p>Happy Customers</p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <img src="https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg" alt="Restaurant Interior" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;