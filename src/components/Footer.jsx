import React from 'react';
import { ArrowUp } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <a href="#home" className="footer-logo">
            KISHAN<span className="logo-dot">.</span>
          </a>
          <p className="footer-desc">
            Crafting scalable and state-of-the-art web products.
          </p>
        </div>

        <div className="footer-right">
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-info">
            <span>Email: kishanpatel4594@gmail.com</span>
            <span>Phone: +91 9879639459</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="copyright">
          &copy; {new Date().getFullYear()} Kishan Sejani. All rights reserved.
        </p>
        <button className="back-to-top" onClick={scrollToTop} aria-label="Scroll to top">
          <ArrowUp size={18} />
        </button>
      </div>
    </footer>
  );
}
