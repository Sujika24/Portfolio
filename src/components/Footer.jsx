import React from 'react';
import { Terminal, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-logo">
          <Terminal className="logo-icon" />
          <span>Sujika<span className="logo-accent"> Selvaraj</span></span>
        </div>

        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Sujika Selvaraj. All rights reserved. Crafted with passion.
        </p>

        <button className="back-to-top" onClick={scrollToTop} aria-label="Scroll to top">
          <ArrowUp size={18} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
