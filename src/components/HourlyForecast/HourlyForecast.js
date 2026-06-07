// components/HourlyForecast/HourlyForecast.js
import React from 'react';
import { getWeatherIcon, formatHour, getTempUnit } from '../../utils/weatherUtils';

const HourlyForecast = ({ hourlyData, unit, timezone }) => {
  const tempUnit = getTempUnit(unit);

  return (
    <section className="hourly-section section-animate" aria-label="Hourly forecast">
      <div className="section-title">Hourly Forecast</div>
      <div className="hourly-scroll scroll-fade-right" role="list">
        {hourlyData.map((item, index) => {
          const isNow = index === 0;
          const icon = getWeatherIcon(item.weather[0].main);
          const time = isNow ? 'NOW' : formatHour(item.dt, timezone || 0);
          const rainChance = Math.round((item.pop || 0) * 100);

          return (
            <div
              key={item.dt}
              className={`hourly-card ${isNow ? 'active' : ''}`}
              role="listitem"
              aria-label={`${time}: ${Math.round(item.main.temp)}${tempUnit}, ${item.weather[0].description}`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {isNow
                ? <span className="now-label">NOW</span>
                : <span className="hourly-time">{time}</span>
              }
              <span className="hourly-icon" aria-hidden="true">{icon}</span>
              <span className="hourly-temp">{Math.round(item.main.temp)}{tempUnit}</span>
              {rainChance > 0 && (
                <span className="hourly-rain">💧{rainChance}%</span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default HourlyForecast;
