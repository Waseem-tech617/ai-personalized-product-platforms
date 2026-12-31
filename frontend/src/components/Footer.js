import React from 'react';
import { Link } from 'react-router-dom'; // Add this import
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faInstagram, faYoutube } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Shop</h3>
          <ul>
            <li><Link to="Categories">Men</Link></li>
            <li><Link to="/Categories">Women</Link></li>
            <li><Link to="/Categories">Kids</Link></li>
            <li><Link to="/Categories">Classics</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Sports</h3>
          <ul>
            <li><Link to="/Health_Fitness">Running</Link></li>
            <li><Link to="/Health_Fitness">Basketball</Link></li>
            <li><Link to="/Health_Fitness">Tennis</Link></li>
            <li><Link to="/Health_Fitness">Boxing</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Support</h3>
          <ul>
            <li><Link to="Blog">Customer Service</Link></li>
            <li><Link to="ProductCard">Order Status</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Company</h3>
          <ul>
            <li><Link to="About">Terms of Use</Link></li>
            <li><Link to="/Blog">Privacy Policy</Link></li>
            <li><Link to="/About">About Us</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Contact</h3>
          <ul>
            <li>Email: jambilal296@gmail.com</li>
            <li>Phone: +923094296052</li>
            <li>Address: 123 Street, Bahawalpur, Pakistan</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 PersonaCartAI. All Rights Reserved.</p>
        <div className="social-icons">
          <a href="https://www.facebook.com/profile.php?id=100064689759503"><FontAwesomeIcon icon={faFacebook} /></a>
          <a href="https://x.com/JamBilal127?t=sg9DjoVNESeDGeNb2qb4mg&s=08"><FontAwesomeIcon icon={faTwitter} /></a>
          <a href="https://www.instagram.com/accounts/login/"><FontAwesomeIcon icon={faInstagram} /></a>
          <a href="https://www.youtube.com/"><FontAwesomeIcon icon={faYoutube} /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;