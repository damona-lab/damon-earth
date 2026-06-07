// utils/weatherUtils.js
// Utility functions for weather data processing

export const API_KEY = process.env.REACT_APP_WEATHER_API_KEY || 'demo';
export const BASE_URL = process.env.REACT_APP_WEATHER_BASE_URL || 'https://api.openweathermap.org/data/2.5';
export const GEO_URL = process.env.REACT_APP_GEO_URL || 'https://api.openweathermap.org/geo/1.0';

// Fetch current weather
export const fetchCurrentWeather = async (city, unit = 'metric') => {
  const res = await fetch(
    `${BASE_URL}/weather?q=${encodeURIComponent(city)}&units=${unit}&appid=${API_KEY}`
  );
  if (!res.ok) throw new Error(res.status === 404 ? 'City not found' : 'Weather service unavailable');
  return res.json();
};

// Fetch weather by coordinates
export const fetchWeatherByCoords = async (lat, lon, unit = 'metric') => {
  const res = await fetch(
    `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`
  );
  if (!res.ok) throw new Error('Could not fetch weather for your location');
  return res.json();
};

// Fetch 5-day / 3-hour forecast
export const fetchForecast = async (city, unit = 'metric') => {
  const res = await fetch(
    `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&units=${unit}&appid=${API_KEY}`
  );
  if (!res.ok) {
    if (res.status === 401) throw new Error('API Key is invalid or not yet active. Please wait up to 2 hours for new keys.');
    if (res.status === 404) throw new Error('City not found for forecast');
    if (res.status === 429) throw new Error('API rate limit reached');
    throw new Error(`Forecast error: ${res.statusText}`);
  }
  return res.json();
};

export const fetchForecastByCoords = async (lat, lon, unit = 'metric') => {
  const res = await fetch(
    `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`
  );
  if (!res.ok) {
    if (res.status === 401) throw new Error('API Key unauthorized');
    if (res.status === 429) throw new Error('API rate limit reached');
    throw new Error('Forecast service unavailable');
  }
  return res.json();
};

// Fetch air quality
export const fetchAirQuality = async (lat, lon) => {
  const res = await fetch(
    `${BASE_URL}/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
  );
  if (!res.ok) return null;
  return res.json();
};

// ---- Helpers ----

export const getWeatherIcon = (condition, isNight = false) => {
  const c = condition?.toLowerCase() || '';
  if (c.includes('thunderstorm')) return '⛈️';
  if (c.includes('drizzle')) return '🌦️';
  if (c.includes('rain') && isNight) return '🌧️';
  if (c.includes('rain')) return '🌧️';
  if (c.includes('snow')) return '❄️';
  if (c.includes('sleet') || c.includes('freezing')) return '🌨️';
  if (c.includes('mist') || c.includes('fog') || c.includes('haze')) return '🌫️';
  if (c.includes('dust') || c.includes('sand')) return '💨';
  if (c.includes('smoke') || c.includes('ash')) return '🌁';
  if (c.includes('tornado') || c.includes('squall')) return '🌪️';
  if (c.includes('cloud') && isNight) return '☁️';
  if (c.includes('cloud')) return '⛅';
  if (c.includes('overcast')) return '☁️';
  if (isNight) return '🌙';
  return '☀️';
};

export const getWeatherTheme = (condition) => {
  const c = condition?.toLowerCase() || '';
  if (c.includes('thunderstorm')) return 'weather-thunderstorm';
  if (c.includes('rain') || c.includes('drizzle')) return 'weather-rain';
  if (c.includes('snow') || c.includes('sleet')) return 'weather-snow';
  if (c.includes('cloud') || c.includes('overcast')) return 'weather-cloudy';
  if (c.includes('mist') || c.includes('fog') || c.includes('haze')) return 'weather-mist';
  if (c.includes('clear')) return 'weather-sunny';
  return '';
};

export const getWeatherAnimation = (condition) => {
  const c = condition?.toLowerCase() || '';
  if (c.includes('thunderstorm')) return 'thunderstorm';
  if (c.includes('rain') || c.includes('drizzle')) return 'rain';
  if (c.includes('snow')) return 'snow';
  if (c.includes('cloud') || c.includes('overcast')) return 'clouds';
  if (c.includes('clear')) return 'sunny';
  if (c.includes('mist') || c.includes('fog')) return 'mist';
  return 'default';
};

export const getCountryFlag = (countryCode) => {
  if (!countryCode) return '';
  const offset = 0x1F1E6;
  const A = 0x41;
  return Array.from(countryCode.toUpperCase())
    .map(c => String.fromCodePoint(c.charCodeAt(0) - A + offset))
    .join('');
};

export const formatTime = (unix, timezone = 0) => {
  const date = new Date(unix * 1000 + timezone * 1000);
  const hours = date.getUTCHours();
  const mins = date.getUTCMinutes().toString().padStart(2, '0');
  const period = hours >= 12 ? 'PM' : 'AM';
  const h = hours % 12 || 12;
  return `${h}:${mins} ${period}`;
};

export const formatDate = (unix, timezone = 0) => {
  const date = new Date(unix * 1000 + timezone * 1000);
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
};

export const formatHour = (unix, timezone = 0) => {
  const date = new Date(unix * 1000 + timezone * 1000);
  const h = date.getUTCHours();
  const period = h >= 12 ? 'PM' : 'AM';
  const display = h % 12 || 12;
  return `${display}${period}`;
};

export const getDayName = (unix) => {
  return new Date(unix * 1000).toLocaleDateString('en-US', { weekday: 'short' });
};

export const isNightTime = (unix, sunrise, sunset) => {
  return unix < sunrise || unix > sunset;
};

/**
 * Rounds temperature for display. 
 * Note: Conversion is handled by the API 'units' parameter.
 */
export const formatTemp = (temp) => (
  temp !== undefined ? Math.round(temp) : '--'
);

export const getTempUnit = (unit) => unit === 'imperial' ? '°F' : '°C';

export const getWindDir = (deg) => {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
};

export const getUVLevel = (uvi) => {
  if (uvi <= 2) return { label: 'Low', color: '#22c55e' };
  if (uvi <= 5) return { label: 'Moderate', color: '#eab308' };
  if (uvi <= 7) return { label: 'High', color: '#f97316' };
  if (uvi <= 10) return { label: 'Very High', color: '#ef4444' };
  return { label: 'Extreme', color: '#a855f7' };
};

export const getAQILabel = (aqi) => {
  const labels = ['', 'Good', 'Fair', 'Moderate', 'Poor', 'Very Poor'];
  const classes = ['', 'aqi-good', 'aqi-good', 'aqi-moderate', 'aqi-unhealthy', 'aqi-hazardous'];
  return { label: labels[aqi] || 'Unknown', cls: classes[aqi] || '' };
};

// Process forecast into daily summaries
export const processDailyForecast = (forecastList) => {
  const days = {};
  forecastList.forEach(item => {
    const date = new Date(item.dt * 1000);
    const key = date.toDateString();
    if (!days[key]) {
      days[key] = {
        dt: item.dt,
        temps: [],
        conditions: [],
        icons: [],
        pop: []
      };
    }
    days[key].temps.push(item.main.temp);
    days[key].conditions.push(item.weather[0].description);
    days[key].icons.push(item.weather[0].main);
    days[key].pop.push(item.pop || 0);
  });

  return Object.values(days).slice(0, 7).map(d => ({
    dt: d.dt,
    min: formatTemp(Math.min(...d.temps)),
    max: formatTemp(Math.max(...d.temps)),
    condition: d.conditions[Math.floor(d.conditions.length / 2)],
    icon: d.icons[Math.floor(d.icons.length / 2)],
    pop: Math.round(Math.max(...d.pop) * 100)
  }));
};

// Weather-based quotes
export const getWeatherQuote = (condition) => {
  const c = condition?.toLowerCase() || '';
  const quotes = {
    clear: [
      "The sun shines not on us, but in us. – John Muir",
      "Keep your face always toward the sunshine.",
      "Every sunny day is a reminder of what's possible."
    ],
    clouds: [
      "There are no rules for good photographs, there are only good photographs.",
      "Even the darkest cloud has a silver lining.",
      "Clouds come floating into my life — H. Tagore"
    ],
    rain: [
      "The sound of rain needs no translation.",
      "Life isn't about waiting for the storm to pass.",
      "Rain is just confetti from the clouds."
    ],
    snow: [
      "Snowflakes are one of nature's most fragile things.",
      "Winter is not a season, it's a celebration.",
      "Like snowflakes, no two days are the same."
    ],
    thunderstorm: [
      "Thunder is good; thunder is impressive. – Mark Twain",
      "After every storm comes a rainbow.",
      "The storm is temporary. Your strength is permanent."
    ],
    mist: [
      "Mist and shadow, cloud and shade.",
      "The fog comes on little cat feet. – Carl Sandburg",
      "Mystery is the beginning of knowledge."
    ]
  };

  if (c.includes('clear') || c.includes('sun')) return quotes.clear[Math.floor(Math.random() * 3)];
  if (c.includes('thunder')) return quotes.thunderstorm[Math.floor(Math.random() * 3)];
  if (c.includes('rain') || c.includes('drizzle')) return quotes.rain[Math.floor(Math.random() * 3)];
  if (c.includes('snow')) return quotes.snow[Math.floor(Math.random() * 3)];
  if (c.includes('mist') || c.includes('fog')) return quotes.mist[Math.floor(Math.random() * 3)];
  return quotes.clouds[Math.floor(Math.random() * 3)];
};

// localStorage helpers
export const saveRecentSearches = (searches) => {
  localStorage.setItem('de_recent_searches', JSON.stringify(searches));
};

export const loadRecentSearches = () => {
  try {
    return JSON.parse(localStorage.getItem('de_recent_searches')) || [];
  } catch { return []; }
};

export const savePreferences = (prefs) => {
  localStorage.setItem('de_preferences', JSON.stringify(prefs));
};

export const loadPreferences = () => {
  try {
    return JSON.parse(localStorage.getItem('de_preferences')) || {};
  } catch { return {}; }
};
