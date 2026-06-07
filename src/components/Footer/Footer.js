// components/Footer/Footer.js
import React from 'react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-content">
        <div className="footer-brand">
          <span aria-hidden="true">🌍</span>
          <div className="footer-brand-name">
            Damon <span>Earth</span>
          </div>
        </div>

        <p className="footer-text">
          © {year} Damon Earth · Powered by OpenWeatherMap API
        </p>

        <nav className="footer-links" aria-label="Footer links">
          <a
            href="https://openweathermap.org"
            className="footer-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Data Source
          </a>
          <a
            href="https://openweathermap.org/api"
            className="footer-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            API Docs
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
