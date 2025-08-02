import React, { useState, useEffect } from 'react';
import { CheckCircle } from 'lucide-react';

interface ReservationData {
  name: string;
  email: string;
  phone: string;
  guests: string;
  date: string;
  time: string;
  occasion: string;
  message: string;
}

const Reservation: React.FC = () => {
  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    email: '',
    phone: '',
    guests: '',
    date: '',
    time: '',
    occasion: '',
    message: ''
  });
  
  const [showModal, setShowModal] = useState(false);
  const [bookingCode, setBookingCode] = useState('');

  useEffect(() => {
    // Set minimum date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minDate = tomorrow.toISOString().split('T')[0];
    
    const dateInput = document.getElementById('date') as HTMLInputElement;
    if (dateInput) {
      dateInput.min = minDate;
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generateBookingCode = (): string => {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    let code = 'OG'; // Oldgrill prefix
    
    // Add 2 random letters
    for (let i = 0; i < 2; i++) {
      code += letters.charAt(Math.floor(Math.random() * letters.length));
    }
    
    // Add 4 random numbers
    for (let i = 0; i < 4; i++) {
      code += numbers.charAt(Math.floor(Math.random() * numbers.length));
    }
    
    return code;
  };

  const validateForm = (): boolean => {
    const { name, email, phone, guests, date, time } = formData;
    
    if (!name || !email || !phone || !guests || !date || !time) {
      alert('Please fill in all required fields.');
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return false;
    }
    
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone.replace(/\D/g, '').slice(-10))) {
      alert('Please enter a valid 10-digit phone number.');
      return false;
    }
    
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      alert('Please select a future date for your reservation.');
      return false;
    }
    
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    const code = generateBookingCode();
    setBookingCode(code);
    setShowModal(true);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      guests: '',
      date: '',
      time: '',
      occasion: '',
      message: ''
    });
    
    // Auto-close modal and redirect after 5 seconds
    setTimeout(() => {
      setShowModal(false);
      document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
    }, 5000);
  };

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeStr: string): string => {
    const [hours, minutes] = timeStr.split(':');
    const time = new Date();
    time.setHours(parseInt(hours), parseInt(minutes));
    return time.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <>
      <section id="reservation" className="reservation">
        <div className="container">
          <div className="section-header">
            <h2>Reserve Your Grill Experience</h2>
            <p>Book your table and let us create an unforgettable flame-grilled dining experience</p>
          </div>
          <div className="reservation-content">
            <form className="reservation-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="guests">Number of Guests</label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select guests</option>
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6">6 Guests</option>
                    <option value="7">7 Guests</option>
                    <option value="8">8 Guests</option>
                    <option value="more">More than 8</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Preferred Date</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="time">Preferred Time</label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select time</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="12:30">12:30 PM</option>
                    <option value="13:00">1:00 PM</option>
                    <option value="13:30">1:30 PM</option>
                    <option value="14:00">2:00 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="18:30">6:30 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="19:30">7:30 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="20:30">8:30 PM</option>
                    <option value="21:00">9:00 PM</option>
                    <option value="21:30">9:30 PM</option>
                    <option value="22:00">10:00 PM</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="occasion">Special Occasion</label>
                <select
                  id="occasion"
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleInputChange}
                >
                  <option value="">Select occasion (optional)</option>
                  <option value="birthday">Birthday Celebration</option>
                  <option value="anniversary">Anniversary</option>
                  <option value="business">Business Meeting</option>
                  <option value="romantic">Romantic Dinner</option>
                  <option value="celebration">Special Celebration</option>
                  <option value="family">Family Gathering</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Special Requests</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Any dietary requirements, seating preferences, or special requests..."
                />
              </div>
              <button type="submit" className="btn btn-primary">Reserve My Table</button>
            </form>
            
            <div className="reservation-info">
              <h3>Reservation Guidelines</h3>
              <ul>
                <li>Reservations can be made up to 30 days in advance</li>
                <li>Please arrive within 15 minutes of your reservation time</li>
                <li>For parties of 8 or more, please call us directly</li>
                <li>Cancellations must be made at least 2 hours in advance</li>
                <li>We hold tables for 15 minutes past reservation time</li>
                <li>Special dietary requirements can be accommodated with advance notice</li>
              </ul>
              <div className="contact-info">
                <h4>Need Assistance?</h4>
                <p>📞 +91 40 1234 5678</p>
                <p>✉️ reservations@oldgrill.com</p>
                <p>🕒 Open Daily: 12:00 PM - 11:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmation Modal */}
      {showModal && (
        <div className="modal" style={{ display: 'block' }}>
          <div className="modal-content">
            <div className="modal-header">
              <h2><CheckCircle size={32} style={{ marginRight: '1rem' }} />Booking Confirmed!</h2>
            </div>
            <div className="modal-body">
              <div className="booking-ticket">
                <div className="ticket-header">
                  <h3>OLDGRILL</h3>
                  <p>Table Reservation Confirmed</p>
                </div>
                <div className="ticket-details">
                  <div className="ticket-detail">
                    <strong>Guest Name:</strong>
                    <span>{formData.name}</span>
                  </div>
                  <div className="ticket-detail">
                    <strong>Party Size:</strong>
                    <span>{formData.guests} {formData.guests === '1' ? 'Person' : 'People'}</span>
                  </div>
                  <div className="ticket-detail">
                    <strong>Date:</strong>
                    <span>{formatDate(formData.date)}</span>
                  </div>
                  <div className="ticket-detail">
                    <strong>Time:</strong>
                    <span>{formatTime(formData.time)}</span>
                  </div>
                  <div className="ticket-detail">
                    <strong>Occasion:</strong>
                    <span>{formData.occasion ? formData.occasion.charAt(0).toUpperCase() + formData.occasion.slice(1).replace('-', ' ') : 'Regular Dining'}</span>
                  </div>
                  <div className="ticket-detail">
                    <strong>Contact:</strong>
                    <span>{formData.phone}</span>
                  </div>
                </div>
                <div className="ticket-code">
                  <p>Reservation Code:</p>
                  <span>{bookingCode}</span>
                </div>
              </div>
              <p className="confirmation-message">
                🔥 Your table has been successfully reserved at Oldgrill! Please save your reservation code and arrive 15 minutes before your scheduled time. We can't wait to serve you our signature flame-grilled specialties!
              </p>
              <button className="btn btn-primary" onClick={() => setShowModal(false)}>
                Perfect! Let's Grill
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Reservation;