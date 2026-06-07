// components/AirQuality/AirQuality.js
import React from 'react';
import { getAQILabel } from '../../utils/weatherUtils';

const AirQuality = ({ data }) => {
  if (!data || !data.list || data.list.length === 0) return null;

  const aq = data.list[0];
  const aqi = aq.main.aqi;
  const components = aq.components;
  const { label, cls } = getAQILabel(aqi);

  const aqiDescriptions = {
    1: 'Air quality is considered satisfactory, and air pollution poses little or no risk.',
    2: 'Air quality is acceptable. However, there may be some concern for a small number of people.',
    3: 'Members of sensitive groups may experience health effects. The general public is less likely to be affected.',
    4: 'Everyone may begin to experience health effects. Members of sensitive groups may experience more serious effects.',
    5: 'Health alert: everyone may experience more serious health effects.'
  };

  const pollutants = [
    { name: 'PM2.5', value: components.pm2_5?.toFixed(1), unit: 'μg/m³' },
    { name: 'PM10', value: components.pm10?.toFixed(1), unit: 'μg/m³' },
    { name: 'O₃', value: components.o3?.toFixed(1), unit: 'μg/m³' },
    { name: 'NO₂', value: components.no2?.toFixed(1), unit: 'μg/m³' },
    { name: 'SO₂', value: components.so2?.toFixed(1), unit: 'μg/m³' },
    { name: 'CO', value: components.co?.toFixed(0), unit: 'μg/m³' },
  ];

  return (
    <section className="air-quality-section section-animate" aria-label="Air quality">
      <div className="section-title">Air Quality</div>
      <div className="air-quality-card glass-card">
        <div className="aqi-header">
          <div>
            <div className="stat-label" style={{ marginBottom: 4 }}>AQI INDEX</div>
            <div className="aqi-number" aria-label={`Air quality index: ${aqi * 50}, ${label}`}>
              {aqi * 50}
            </div>
            <div className="aqi-description">{aqiDescriptions[aqi]}</div>
          </div>
          <span className={`aqi-badge ${cls}`} role="status">{label}</span>
        </div>

        <div className="divider"></div>

        <div className="pollutant-grid" aria-label="Pollutant levels">
          {pollutants.map(p => (
            <div className="pollutant-item" key={p.name}>
              <div className="pollutant-name">{p.name}</div>
              <div className="pollutant-value">{p.value ?? '—'}</div>
              <div className="pollutant-unit">{p.unit}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AirQuality;
