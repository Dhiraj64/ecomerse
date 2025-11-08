import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About Section */}
        <div className="footer-section">
          <h3><i className="fas fa-spa"></i> Maa Bhagwati Flowers</h3>
          <p>
            Your trusted source for fresh, beautiful flowers for every occasion.
            We deliver happiness with every bouquet.
          </p>
          <div className="social-icons">
            <a href="https://www.instagram.com/maabhagwatiflowers" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-whatsapp"></i>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter"></i>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/login">Login</a></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-section">
          <h4>Categories</h4>
          <ul>
            <li><a href="/products">Roses</a></li>
            <li><a href="/products">Lilies</a></li>
            <li><a href="/products">Orchids</a></li>
            <li><a href="/products">Wedding Flowers</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h4>Contact Us</h4>
          <ul className="contact-info">
            <li>
              <i className="fas fa-phone"></i>
              <span>+91 9876543210</span>
            </li>
            <li>
              <i className="fas fa-envelope"></i>
              <span>info@maabhagwatiflowers.com</span>
            </li>
            <li>
              <i className="fas fa-map-marker-alt"></i>
              <span>Delhi, India</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>© 2024 Maa Bhagwati Flowers. All Rights Reserved.</p>
        <p>Made with <i className="fas fa-heart"></i> for Flower Lovers</p>
      </div>
    </footer>
  );
};

export default Footer;
