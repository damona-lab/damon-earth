// components/CurrentWeather/CurrentWeather.js
import React, { useMemo } from 'react';
import {
  getWeatherIcon,
  getCountryFlag,
  formatTime,
  formatDate,
  getTempUnit,
  getWindDir,
  getUVLevel,
  getWeatherQuote,
  isNightTime
} from '../../utils/weatherUtils';

const CurrentWeather = ({ data, unit }) => {
  const tempUnit = getTempUnit(unit);
  const isNight = isNightTime(data.dt, data.sys.sunrise, data.sys.sunset);
  const icon = getWeatherIcon(data.weather[0].main, isNight);
  const flag = getCountryFlag(data.sys.country);
  const condition = data.weather[0].description;
  const quote = useMemo(() => getWeatherQuote(condition), [condition]);
  const uv = getUVLevel(data.uvi || 3);

  const sunriseTime = formatTime(data.sys.sunrise, data.timezone);
  const sunsetTime = formatTime(data.sys.sunset, data.timezone);
  const currentDate = formatDate(data.dt, data.timezone);

  // Sun arc progress
  const now = data.dt + data.timezone;
  const rise = data.sys.sunrise + data.timezone;
  const set = data.sys.sunset + data.timezone;
  const progress = Math.max(0, Math.min(1, (now - rise) / (set - rise)));
  const arcAngle = progress * Math.PI;
  const arcX = 50 + 45 * Math.cos(Math.PI - arcAngle);
  const arcY = 90 - 70 * Math.sin(arcAngle);

  const stats = [
    { icon: '💧', label: 'Humidity', value: `${data.main.humidity}`, unit: '%' },
    { icon: '🌬️', label: 'Wind', value: `${Math.round(unit === 'imperial' ? data.wind.speed : data.wind.speed * 3.6)}`, unit: unit === 'imperial' ? 'mph' : 'km/h' },
    { icon: '🔽', label: 'Pressure', value: `${data.main.pressure}`, unit: 'hPa' },
    { icon: '👁️', label: 'Visibility', value: `${Math.round((data.visibility || 10000) / 1000)}`, unit: 'km' },
  ];

  return (
    <div className="current-weather-section">
      {/* Main card */}
      <div className="current-main-card glass-card">
        {/* Header */}
        <div className="location-header">
          <div>
            <div className="location-name">{data.name}</div>
            <div className="location-country">
              <span className="country-flag" aria-hidden="true">{flag}</span>
              <span>{data.sys.country}</span>
              <span className="badge badge-blue">{isNight ? 'Night' : 'Day'}</span>
            </div>
          </div>
          <div className="weather-time">
            <div>{currentDate}</div>
          </div>
        </div>

        {/* Temperature */}
        <div className="temp-display">
          <div>
            <div className="temp-number">
              {Math.round(data.main.temp)}
              <sup className="temp-unit-sup">{tempUnit}</sup>
            </div>
          </div>
          <span className="weather-icon-large" aria-hidden="true">{icon}</span>
        </div>

        <div className="temp-details">
          <div className="condition-label">{condition}</div>
          <div className="feels-like">Feels like {Math.round(data.main.feels_like)}{tempUnit}</div>
          <div className="high-low">
            H: {Math.round(data.main.temp_max)}{tempUnit} · L: {Math.round(data.main.temp_min)}{tempUnit}
          </div>
        </div>

        {/* Quote */}
        <div className="weather-quote">{quote}</div>

        {/* Stats grid */}
        <div className="divider"></div>
        <div className="stats-grid">
          {stats.map(s => (
            <div className="stat-item" key={s.label}>
              <div className="stat-icon" aria-hidden="true">{s.icon}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}<span> {s.unit}</span></div>
            </div>
          ))}
        </div>
      </div>

      {/* Right column: Sun times + UV */}
      <div className="sun-times-card glass-card">
        <h3>Sun & UV</h3>

        {/* Sun arc SVG */}
        <div className="sun-arc">
          <svg className="sun-arc-svg" viewBox="0 0 100 100" aria-hidden="true">
            {/* Arc path */}
            <path
              d="M 5 90 A 45 70 0 0 1 95 90"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Progress arc */}
            <path
              d={`M 5 90 A 45 70 0 0 1 ${arcX} ${arcY}`}
              fill="none"
              stroke="url(#sunGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Defs */}
            <defs>
              <linearGradient id="sunGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#fbbf24" />
              </linearGradient>
            </defs>
            {/* Sun position dot */}
            <circle cx={arcX} cy={arcY} r="4" fill="#fbbf24">
              <animate attributeName="r" values="4;5;4" dur="2s" repeatCount="indefinite" />
            </circle>
            {/* Horizon */}
            <line x1="5" y1="90" x2="95" y2="90" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          </svg>
        </div>

        {/* Sunrise/Sunset */}
        <div className="sun-row">
          <div className="sun-item">
            <span className="sun-icon" aria-hidden="true">🌅</span>
            <div className="sun-info">
              <div className="sun-info-label">Sunrise</div>
              <div className="sun-info-time">{sunriseTime}</div>
            </div>
          </div>
          <div className="sun-item">
            <span className="sun-icon" aria-hidden="true">🌇</span>
            <div className="sun-info">
              <div className="sun-info-label">Sunset</div>
              <div className="sun-info-time">{sunsetTime}</div>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        {/* UV Index */}
        <div>
          <div className="section-title" style={{fontSize:'12px', marginBottom:'8px'}}>UV INDEX</div>
          <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'8px'}}>
            <span className="stat-value" style={{fontSize:'28px'}}>{data.uvi ?? 3}</span>
            <span className="badge" style={{background: `${uv.color}22`, color: uv.color, border: `1px solid ${uv.color}44`}}>
              {uv.label}
            </span>
          </div>
          <div className="uv-bar">
            <div
              className="uv-indicator"
              style={{ left: `${Math.min(100, ((data.uvi ?? 3) / 11) * 100)}%` }}
            />
          </div>
          <div className="uv-labels">
            <span>Low</span><span>Mod</span><span>High</span><span>V.High</span><span>Ext</span>
          </div>
        </div>

        <div className="divider"></div>

        {/* Wind direction */}
        <div>
          <div className="section-title" style={{fontSize:'12px', marginBottom:'8px'}}>WIND DIRECTION</div>
          <div style={{display:'flex', alignItems:'center', gap: 'var(--space-md)'}}>
            <div style={{
              width: 48, height: 48,
              borderRadius: '50%',
              background: 'var(--bg-glass-light)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 24,
              transform: `rotate(${data.wind.deg || 0}deg)`,
              transition: 'transform 1s ease'
            }}>🧭</div>
            <div>
              <div className="stat-value">{getWindDir(data.wind.deg || 0)}</div>
              <div className="stat-label">{data.wind.deg || 0}°</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
