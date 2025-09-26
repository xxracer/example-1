import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-logo">
          <img src="/reign-logo-white.png" alt="Reign BJJ" />
        </div>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#programs">Programs</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="footer-socials">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
        <div className="footer-sponsors">
          <img src="/sponsor-logo.png" alt="Sponsor" />
        </div>
        <div className="footer-copy">
          <p>&copy; {new Date().getFullYear()} Reign BJJ. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;