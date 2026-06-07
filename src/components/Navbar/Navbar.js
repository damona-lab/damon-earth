// components/Navbar/Navbar.js
import React, { useState, useEffect } from 'react';

const Navbar = ({ theme, toggleTheme, unit, toggleUnit }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDateTime = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    }) + ' · ' + date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <nav className="navbar">
      <a className="navbar-logo" href="/" aria-label="Damon Earth Home">
        <div className="navbar-logo-icon">🌍</div>
        <div className="navbar-logo-text">
          Damon <span>Earth</span>
        </div>
      </a>

      <div className="navbar-controls">
        <span className="navbar-date">{formatDateTime(currentTime)}</span>

        <div className="unit-toggle" role="group" aria-label="Temperature unit">
          <button
            className={`unit-btn ${unit === 'metric' ? 'active' : ''}`}
            onClick={() => unit !== 'metric' && toggleUnit()}
            aria-pressed={unit === 'metric'}
          >
            °C
          </button>
          <button
            className={`unit-btn ${unit === 'imperial' ? 'active' : ''}`}
            onClick={() => unit !== 'imperial' && toggleUnit()}
            aria-pressed={unit === 'imperial'}
          >
            °F
          </button>
        </div>

        <button
          className="icon-btn"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
