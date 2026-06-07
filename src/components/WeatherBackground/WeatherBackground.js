// components/WeatherBackground/WeatherBackground.js
import React, { useMemo } from 'react';

// Rain animation
const Rain = () => {
  const drops = useMemo(() => Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 0.5 + Math.random() * 0.8,
    height: 12 + Math.random() * 16,
    opacity: 0.3 + Math.random() * 0.4
  })), []);

  return (
    <div className="rain-container" aria-hidden="true">
      {drops.map(d => (
        <div
          key={d.id}
          className="raindrop"
          style={{
            left: `${d.left}%`,
            animationDelay: `${d.delay}s`,
            animationDuration: `${d.duration}s`,
            height: `${d.height}px`,
            opacity: d.opacity
          }}
        />
      ))}
    </div>
  );
};

// Snow animation
const Snow = () => {
  const flakes = useMemo(() => Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 6 + Math.random() * 8,
    size: 10 + Math.random() * 16,
    char: ['❄', '❅', '❆', '✦', '·'][Math.floor(Math.random() * 5)]
  })), []);

  return (
    <div className="rain-container" aria-hidden="true">
      {flakes.map(f => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            animationDelay: `${f.delay}s`,
            animationDuration: `${f.duration}s`,
            fontSize: `${f.size}px`
          }}
        >
          {f.char}
        </span>
      ))}
    </div>
  );
};

// Thunderstorm = Rain + Lightning flash
const Thunderstorm = () => {
  const flashes = useMemo(() => Array.from({ length: 3 }, (_, i) => ({
    id: i,
    delay: i * 4 + Math.random() * 3,
    duration: 6 + Math.random() * 6
  })), []);

  return (
    <>
      <Rain />
      {flashes.map(f => (
        <div
          key={f.id}
          className="lightning"
          aria-hidden="true"
          style={{
            '--flash-duration': `${f.duration}s`,
            animationDelay: `${f.delay}s`
          }}
        />
      ))}
    </>
  );
};

// Clouds drift
const Clouds = () => {
  const clouds = useMemo(() => Array.from({ length: 5 }, (_, i) => ({
    id: i,
    top: 5 + i * 15,
    delay: i * 8,
    duration: 35 + i * 10,
    size: 40 + i * 20
  })), []);

  return (
    <div className="rain-container" aria-hidden="true">
      {clouds.map(c => (
        <span
          key={c.id}
          className="cloud-drift"
          style={{
            top: `${c.top}%`,
            animationDelay: `${c.delay}s`,
            animationDuration: `${c.duration}s`,
            fontSize: `${c.size}px`
          }}
        >
          ☁
        </span>
      ))}
    </div>
  );
};

// Sunny particles
const Sunny = () => {
  const rays = useMemo(() => Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 10,
    duration: 15 + Math.random() * 20,
    size: 4 + Math.random() * 8,
  })), []);

  return (
    <div className="rain-container" aria-hidden="true">
      {rays.map(r => (
        <div
          key={r.id}
          className="particle"
          style={{
            left: `${r.left}%`,
            width: `${r.size}px`,
            height: `${r.size}px`,
            animationDelay: `${r.delay}s`,
            animationDuration: `${r.duration}s`,
            background: 'radial-gradient(circle, rgba(251,191,36,0.5) 0%, transparent 70%)'
          }}
        />
      ))}
    </div>
  );
};

// Stars (clear night)
const Stars = () => {
  const stars = useMemo(() => Array.from({ length: 80 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 60,
    delay: Math.random() * 4,
    duration: 2 + Math.random() * 3,
    size: 1 + Math.random() * 2
  })), []);

  return (
    <div className="rain-container" aria-hidden="true">
      {stars.map(s => (
        <div
          key={s.id}
          className="star"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`
          }}
        />
      ))}
    </div>
  );
};

// Floating particles (general ambient)
const Particles = () => {
  const particles = useMemo(() => Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 20,
    duration: 20 + Math.random() * 20,
    size: 6 + Math.random() * 10
  })), []);

  return (
    <div className="particles-container" aria-hidden="true">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`
          }}
        />
      ))}
    </div>
  );
};

// Main component — picks the right animation
const WeatherBackground = ({ type, isNight }) => {
  if (type === 'rain') return <><Particles /><Rain /></>;
  if (type === 'snow') return <><Particles /><Snow /></>;
  if (type === 'thunderstorm') return <><Particles /><Thunderstorm /></>;
  if (type === 'clouds') return <><Particles /><Clouds /></>;
  if (type === 'sunny' && isNight) return <><Particles /><Stars /></>;
  if (type === 'sunny') return <><Particles /><Sunny /></>;
  if (type === 'mist') return <><Particles /><Clouds /></>;
  return <Particles />;
};

export default WeatherBackground;
