// App.js — Damon Earth Root Component
import React, { useState, useEffect, useCallback } from 'react';

import Navbar from './components/Navbar/Navbar';
import SearchBar from './components/SearchBar/SearchBar';
import CurrentWeather from './components/CurrentWeather/CurrentWeather';
import HourlyForecast from './components/HourlyForecast/HourlyForecast';
import Forecast from './components/Forecast/Forecast';
import AirQuality from './components/AirQuality/AirQuality';
import WeatherAlerts from './components/WeatherAlerts/WeatherAlerts';
import WeatherMap from './components/WeatherMap/WeatherMap';
import WeatherBackground from './components/WeatherBackground/WeatherBackground';
import Footer from './components/Footer/Footer';

import { useWeather } from './hooks/useWeather';
import { getWeatherTheme, getWeatherAnimation, isNightTime, loadPreferences, savePreferences } from './utils/weatherUtils';

// ── Loading splash ──────────────────────────────────────────
const LoadingScreen = () => (
  <div className="loading-overlay" role="status" aria-live="polite">
    <div className="loading-logo" aria-hidden="true">🌍</div>
    <div className="loading-text">Damon Earth</div>
    <div className="loading-dots">
      <div className="loading-dot" />
      <div className="loading-dot" />
      <div className="loading-dot" />
    </div>
  </div>
);

// ── Error card ───────────────────────────────────────────────
const ErrorCard = ({ message, onRetry }) => (
  <div className="error-card" role="alert">
    <div className="error-icon" aria-hidden="true">🌐</div>
    <div className="error-title">Couldn't load weather</div>
    <div className="error-message">{message}</div>
    {onRetry && (
      <button
        onClick={onRetry}
        className="search-btn"
        style={{ marginTop: 'var(--space-lg)', padding: '10px 24px' }}
      >
        Try Again
      </button>
    )}
  </div>
);

// ── Empty / Welcome state ────────────────────────────────────
const EmptyState = ({ onSampleSearch }) => (
  <div className="empty-state">
    <div className="empty-icon" aria-hidden="true">🌍</div>
    <h1 className="empty-title">Welcome to Damon Earth</h1>
    <p className="empty-subtitle">
      Search for any city to get real-time weather, 7-day forecasts, air quality and more.
    </p>
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginTop: 'var(--space-md)' }}>
      {['Nairobi', 'London', 'Tokyo', 'New York', 'Sydney'].map(city => (
        <button
          key={city}
          className="search-btn"
          style={{ background: 'var(--bg-glass-light)', border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)', boxShadow: 'none', fontFamily: 'var(--font-body)', fontWeight: 400 }}
          onClick={() => onSampleSearch(city)}
        >
          {city}
        </button>
      ))}
    </div>
  </div>
);

// ════════════════════════════════════════════════════════════
// APP
// ════════════════════════════════════════════════════════════
function App() {
  const prefs = loadPreferences();

  // ── Preferences state ──
  const [theme, setTheme] = useState(prefs.theme || 'dark');
  const [unit, setUnit] = useState(prefs.unit || 'metric');
  const [lastCity, setLastCity] = useState(prefs.lastCity || null);
  const [appReady, setAppReady] = useState(false);

  // ── Weather data hook ──
  const {
    currentWeather,
    forecast,
    hourlyForecast,
    airQuality,
    loading,
    error,
    recentSearches,
    searchCity,
    searchByLocation,
    removeFromRecent
  } = useWeather(unit);

  // ── App init ──
  useEffect(() => {
    const timer = setTimeout(() => setAppReady(true), 800);
    return () => clearTimeout(timer);
  }, []);

  // ── Persist preferences ──
  useEffect(() => {
    savePreferences({ theme, unit, lastCity });
  }, [theme, unit, lastCity]);

  // ── Apply theme to document ──
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // ── Auto load last city ──
  useEffect(() => {
    if (appReady && lastCity) {
      searchCity(lastCity);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appReady]);

  // ── Handlers ──
  const handleSearch = useCallback((city) => {
    setLastCity(city);
    searchCity(city);
  }, [searchCity]);

  const handleLocationSearch = useCallback((lat, lon) => {
    searchByLocation(lat, lon);
  }, [searchByLocation]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');
  const toggleUnit = () => setUnit(u => u === 'metric' ? 'imperial' : 'metric');

  // ── Weather-based classes & animations ──
  const weatherCondition = currentWeather?.weather?.[0]?.main || '';
  const weatherTheme = getWeatherTheme(weatherCondition);
  const animationType = getWeatherAnimation(weatherCondition);
  const nightTime = currentWeather
    ? isNightTime(currentWeather.dt, currentWeather.sys.sunrise, currentWeather.sys.sunset)
    : false;

  // ── App class ──
  const appClass = ['app', weatherTheme].filter(Boolean).join(' ');

  return (
    <div className={appClass}>
      {/* Animated weather background */}
      <WeatherBackground type={animationType} isNight={nightTime} />

      {/* Loading splash */}
      {!appReady && <LoadingScreen />}

      <div className="app-content">
        {/* ── Navbar ── */}
        <Navbar
          theme={theme}
          toggleTheme={toggleTheme}
          unit={unit}
          toggleUnit={toggleUnit}
        />

        {/* ── Search ── */}
        <SearchBar
          onSearch={handleSearch}
          onLocationSearch={handleLocationSearch}
          recentSearches={recentSearches}
          onRemoveRecent={removeFromRecent}
        />

        {/* ── Main content ── */}
        {loading && (
          <div aria-live="polite" aria-label="Loading weather data">
            <div className="spinner" role="status" />
          </div>
        )}

        {error && !loading && (
          <ErrorCard message={error} onRetry={() => lastCity && searchCity(lastCity)} />
        )}

        {!loading && !error && !currentWeather && (
          <EmptyState onSampleSearch={handleSearch} />
        )}

        {!loading && !error && currentWeather && (
          <>
            {/* ── Current weather + sun card ── */}
            <CurrentWeather data={currentWeather} unit={unit} />

            {/* ── Weather alerts ── */}
            <WeatherAlerts condition={weatherCondition} />

            {/* ── Hourly forecast ── */}
            {hourlyForecast && (
              <HourlyForecast
                hourlyData={hourlyForecast}
                unit={unit}
                timezone={currentWeather.timezone}
              />
            )}

            {/* ── 7-day forecast ── */}
            {forecast && (
              <Forecast forecastData={forecast} unit={unit} />
            )}

            {/* ── Air quality ── */}
            {airQuality && (
              <AirQuality data={airQuality} />
            )}

            {/* ── Weather map ── */}
            <WeatherMap
              lat={currentWeather.coord?.lat}
              lon={currentWeather.coord?.lon}
              city={currentWeather.name}
            />
          </>
        )}

        {/* ── Footer ── */}
        <Footer />
      </div>
    </div>
  );
}

export default App;
