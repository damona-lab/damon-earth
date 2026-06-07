// components/WeatherCard/WeatherCard.js
import React from 'react';

/**
 * Generic detail card with icon, label, value
 */
const WeatherCard = ({ icon, label, value, unit, sublabel, color }) => {
  return (
    <div
      className="stat-item"
      style={color ? { '--card-accent': color } : undefined}
      role="article"
      aria-label={`${label}: ${value}${unit || ''}`}
    >
      <div className="stat-icon" aria-hidden="true">{icon}</div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">
        {value}
        {unit && <span> {unit}</span>}
      </div>
      {sublabel && <div className="stat-label" style={{marginTop:2}}>{sublabel}</div>}
    </div>
  );
};

export default WeatherCard;
