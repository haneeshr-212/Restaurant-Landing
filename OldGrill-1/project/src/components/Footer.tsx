import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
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
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Oldgrill</h3>
            <p>Experience the finest dining in the heart of Hyderabad. Where tradition meets innovation.</p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="social-link" aria-label="YouTube">
                <Youtube size={20} />
              </a>
            </div>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><span onClick={() => scrollToSection('hero')} style={{ cursor: 'pointer' }}>Home</span></li>
              <li><span onClick={() => scrollToSection('about')} style={{ cursor: 'pointer' }}>About Us</span></li>
              <li><span onClick={() => scrollToSection('menu')} style={{ cursor: 'pointer' }}>Menu</span></li>
              <li><span onClick={() => scrollToSection('reservation')} style={{ cursor: 'pointer' }}>Reservations</span></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>📍 123 Banjara Hills Road, Hyderabad</p>
            <p>📞 +91 40 1234 5678</p>
            <p>✉️ info@oldgrill.com</p>
          </div>
          <div className="footer-section">
            <h4>Opening Hours</h4>
            <p>Monday - Thursday<br/>12:00 PM - 11:00 PM</p>
            <p>Friday - Sunday<br/>12:00 PM - 12:00 AM</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Oldgrill. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;