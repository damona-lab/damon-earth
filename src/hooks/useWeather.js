// hooks/useWeather.js
import { useState, useCallback } from 'react';
import {
  fetchCurrentWeather,
  fetchForecast,
  fetchAirQuality,
  fetchWeatherByCoords,
  fetchForecastByCoords,
  processDailyForecast,
  saveRecentSearches,
  loadRecentSearches
} from '../utils/weatherUtils';

export const useWeather = (unit = 'metric') => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [hourlyForecast, setHourlyForecast] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [recentSearches, setRecentSearches] = useState(loadRecentSearches);

  const addToRecent = useCallback((city) => {
    setRecentSearches(prev => {
      const filtered = prev.filter(s => s.toLowerCase() !== city.toLowerCase());
      const updated = [city, ...filtered].slice(0, 6);
      saveRecentSearches(updated);
      return updated;
    });
  }, []);

  const removeFromRecent = useCallback((city) => {
    setRecentSearches(prev => {
      const updated = prev.filter(s => s !== city);
      saveRecentSearches(updated);
      return updated;
    });
  }, []);

  const searchCity = useCallback(async (city) => {
    setLoading(true);
    setError(null);
    try {
      const [weather, forecastData] = await Promise.all([
        fetchCurrentWeather(city, unit),
        fetchForecast(city, unit)
      ]);

      setCurrentWeather(weather);

      // Hourly: next 8 (24h)
      setHourlyForecast(forecastData.list.slice(0, 8));

      // Daily
      setForecast(processDailyForecast(forecastData.list));

      // Air quality
      const aq = await fetchAirQuality(weather.coord.lat, weather.coord.lon);
      setAirQuality(aq);

      addToRecent(city);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [unit, addToRecent]);

  const searchByLocation = useCallback(async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const [weather, forecastData] = await Promise.all([
        fetchWeatherByCoords(lat, lon, unit),
        fetchForecastByCoords(lat, lon, unit)
      ]);

      setCurrentWeather(weather);
      setHourlyForecast(forecastData.list.slice(0, 8));
      setForecast(processDailyForecast(forecastData.list));

      const aq = await fetchAirQuality(lat, lon);
      setAirQuality(aq);

      addToRecent(weather.name);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [unit, addToRecent]);

  return {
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
  };
};

// hooks/useGeolocation.js
export const useGeolocation = () => {
  const [locError, setLocError] = useState(null);
  const [locLoading, setLocLoading] = useState(false);

  const getLocation = useCallback((onSuccess) => {
    if (!navigator.geolocation) {
      setLocError('Geolocation not supported by your browser');
      return;
    }
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocLoading(false);
        onSuccess(pos.coords.latitude, pos.coords.longitude);
      },
      (err) => {
        setLocLoading(false);
        setLocError('Location access denied. Please search manually.');
      },
      { timeout: 8000 }
    );
  }, []);

  return { getLocation, locError, locLoading };
};

// hooks/useVoiceSearch.js
export const useVoiceSearch = (onResult) => {
  const [listening, setListening] = useState(false);
  const [voiceError, setVoiceError] = useState(null);

  const startListening = useCallback(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceError('Voice search not supported in this browser');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => {
      setListening(false);
      setVoiceError('Voice recognition failed. Please try again.');
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
    };

    recognition.start();
  }, [onResult]);

  return { startListening, listening, voiceError };
};
