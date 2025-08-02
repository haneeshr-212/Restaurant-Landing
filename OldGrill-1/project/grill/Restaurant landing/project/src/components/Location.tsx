import React from 'react';
import { MapPin, Clock, Phone, Car } from 'lucide-react';

const Location: React.FC = () => {
  return (
    <section id="location" className="location">
      <div className="container">
        <div className="section-header">
          <h2>Visit Us</h2>
          <p>Find us in the heart of Hyderabad</p>
        </div>
        <div className="location-content">
          <div className="location-info">
            <div className="location-item">
              <div className="location-icon">
                <MapPin size={24} />
              </div>
              <div className="location-details">
                <h4>Address</h4>
                <p>123 Banjara Hills Road,<br/>Hyderabad, Telangana 500034</p>
              </div>
            </div>
            <div className="location-item">
              <div className="location-icon">
                <Clock size={24} />
              </div>
              <div className="location-details">
                <h4>Opening Hours</h4>
                <p>Monday - Thursday: 12:00 PM - 11:00 PM<br/>
                Friday - Sunday: 12:00 PM - 12:00 AM</p>
              </div>
            </div>
            <div className="location-item">
              <div className="location-icon">
                <Phone size={24} />
              </div>
              <div className="location-details">
                <h4>Contact</h4>
                <p>Phone: +91 40 1234 5678<br/>
                Email: info@oldgrill.com</p>
              </div>
            </div>
            <div className="location-item">
              <div className="location-icon">
                <Car size={24} />
              </div>
              <div className="location-details">
                <h4>Parking</h4>
                <p>Complimentary valet parking<br/>
                Self-parking available</p>
              </div>
            </div>
          </div>
          <div className="location-map">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15227.853278951353!2d78.44457895!3d17.41558195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sBanjara%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1645123456789!5m2!1sen!2sin"
              width="100%" 
              height="400" 
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Oldgrill Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;