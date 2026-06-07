// components/WeatherAlerts/WeatherAlerts.js
import React from 'react';

/**
 * WeatherAlerts — shows mock alerts or real ones if passed in.
 * In the real app, you can pass alerts from One Call API.
 */
const WeatherAlerts = ({ condition, alerts }) => {
  // Generate contextual mock alert based on condition
  const getMockAlert = (cond) => {
    const c = (cond || '').toLowerCase();
    if (c.includes('thunderstorm')) {
      return {
        event: '⚡ Thunderstorm Warning',
        description: 'Severe thunderstorms expected in your area. Lightning and strong winds possible. Stay indoors and away from windows.',
        severity: 'severe'
      };
    }
    if (c.includes('rain') && c.includes('heavy')) {
      return {
        event: '🌧️ Heavy Rain Advisory',
        description: 'Heavy rainfall expected. Possible flash flooding in low-lying areas. Avoid driving through flooded roadways.',
        severity: 'moderate'
      };
    }
    if (c.includes('snow') || c.includes('blizzard')) {
      return {
        event: '❄️ Winter Storm Watch',
        description: 'Significant snow accumulation expected. Travel may become difficult or impossible. Prepare emergency supplies.',
        severity: 'moderate'
      };
    }
    return null;
  };

  const mockAlert = getMockAlert(condition);
  const displayAlerts = alerts || (mockAlert ? [mockAlert] : []);

  if (displayAlerts.length === 0) return null;

  return (
    <section className="alerts-section section-animate" aria-label="Weather alerts">
      <div className="section-title">Weather Alerts</div>
      {displayAlerts.map((alert, i) => (
        <div className="alert-card" key={i} role="alert" aria-live="polite">
          <span className="alert-icon" aria-hidden="true">⚠️</span>
          <div className="alert-content">
            <div className="alert-title">{alert.event}</div>
            <div className="alert-description">{alert.description}</div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default WeatherAlerts;
