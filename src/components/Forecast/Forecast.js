// components/Forecast/Forecast.js
import React from 'react';
import { getWeatherIcon, getDayName, getTempUnit } from '../../utils/weatherUtils';

const Forecast = ({ forecastData, unit }) => {
  const tempUnit = getTempUnit(unit);

  // Get overall temp range for bar scaling
  const allTemps = forecastData.flatMap(d => [d.min, d.max]);
  const globalMin = Math.min(...allTemps);
  const globalMax = Math.max(...allTemps);
  const range = globalMax - globalMin || 1;

  return (
    <section className="forecast-section section-animate" aria-label="7-day forecast">
      <div className="section-title">7-Day Forecast</div>
      <div className="forecast-card glass-card">
        <ol className="forecast-list" style={{ listStyle: 'none' }}>
          {forecastData.map((day, index) => {
            const icon = getWeatherIcon(day.icon);
            const dayName = index === 0 ? 'Today' : getDayName(day.dt);
            const barLeft = ((day.min - globalMin) / range) * 100;
            const barWidth = ((day.max - day.min) / range) * 100;

            return (
              <li
                key={day.dt}
                className="forecast-item"
                aria-label={`${dayName}: ${day.condition}, low ${day.min}${tempUnit}, high ${day.max}${tempUnit}`}
              >
                {/* Day info */}
                <div className="forecast-day">
                  <span className={`forecast-day-name ${index === 0 ? 'today' : ''}`}>
                    {dayName}
                  </span>
                  <span className="forecast-icon" aria-hidden="true">{icon}</span>
                </div>

                {/* Condition */}
                <span className="forecast-condition">{day.condition}</span>

                {/* Temp bar */}
                <div className="forecast-bar-container">
                  <span className="forecast-min">{day.min}{tempUnit}</span>
                  <div className="forecast-bar" aria-hidden="true">
                    <div
                      className="forecast-bar-fill"
                      style={{
                        marginLeft: `${barLeft}%`,
                        width: `${barWidth}%`,
                        opacity: 0.7 + (index / forecastData.length) * 0.3
                      }}
                    />
                  </div>
                  <span className="forecast-max">{day.max}{tempUnit}</span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Forecast;
