// components/WeatherMap/WeatherMap.js
import React from 'react';

const WeatherMap = ({ lat, lon, city }) => {
  return (
    <section className="map-section section-animate" aria-label="Weather map">
      <div className="section-title">Weather Map</div>
      <div className="map-card glass-card">
        <div className="map-overlay" aria-hidden="true" />
        {lat && lon && (
          <span className="map-pin" style={{ top: '45%', left: '48%' }} aria-hidden="true">📍</span>
        )}
        <div className="map-placeholder">
          <div className="map-placeholder-icon" aria-hidden="true">🗺️</div>
          <div className="map-placeholder-text">
            {city ? `${city} Weather Map` : 'Interactive Weather Map'}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            Integrate with OpenLayers or Mapbox for live radar & satellite layers
          </div>
          {lat && lon && (
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
              📌 {lat?.toFixed(4)}, {lon?.toFixed(4)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default WeatherMap;
