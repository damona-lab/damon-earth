# 🌍 Damon Earth — Premium Futuristic Weather App

A beautiful, full-featured React weather application with glassmorphism UI, animated weather backgrounds, 7-day forecasts, air quality monitoring, and much more.

---

## ✨ Features

- 🔍 **City Search** with recent search history
- 🎙️ **Voice Search** (Web Speech API)
- 📍 **Geolocation** — detect your current position
- 🌡️ **Current Weather**: temperature, feels like, humidity, wind, pressure, visibility
- 🌅 **Sunrise & Sunset** with animated arc
- ☀️ **UV Index** meter
- ⏱️ **Hourly Forecast** (next 24 hours)
- 📅 **7-Day Forecast** with temperature range bars
- 💨 **Air Quality Index** with pollutant breakdown
- ⚠️ **Weather Alerts** section
- 🗺️ **Weather Map** placeholder (ready for Mapbox / OpenLayers)
- 🎨 **Animated backgrounds**: Rain, Snow, Thunderstorm, Sunny, Clouds, Stars
- 🌙 **Dark / Light Mode** toggle
- °C / °F **unit toggle**
- 💾 **localStorage** for preferences & recent searches
- 🌍 **Country flag** display
- 📱 **Fully responsive** (mobile, tablet, desktop)
- ♿ **Accessible** with ARIA labels

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up your API key

Create a `.env` file in the project root:

```
REACT_APP_WEATHER_API_KEY=your_openweathermap_api_key_here
REACT_APP_WEATHER_BASE_URL=https://api.openweathermap.org/data/2.5
REACT_APP_GEO_URL=https://api.openweathermap.org/geo/1.0
```

Get your **free API key** at: [https://openweathermap.org/api](https://openweathermap.org/api)

> **Note**: The free tier includes current weather, 5-day/3-hour forecast, and air pollution APIs — everything Damon Earth needs!

### 3. Start the development server

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
damon-earth/
├── public/
│   ├── index.html          # PWA-ready HTML
│   └── manifest.json       # Web app manifest
├── src/
│   ├── components/
│   │   ├── Navbar/          # Top navigation bar
│   │   ├── SearchBar/       # Search + voice + location
│   │   ├── CurrentWeather/  # Main weather card + sun arc
│   │   ├── HourlyForecast/  # 24hr horizontal scroll
│   │   ├── Forecast/        # 7-day forecast list
│   │   ├── WeatherCard/     # Reusable stat card
│   │   ├── AirQuality/      # AQI + pollutants
│   │   ├── WeatherAlerts/   # Alert notifications
│   │   ├── WeatherMap/      # Map placeholder
│   │   ├── WeatherBackground/ # Animated effects
│   │   └── Footer/          # App footer
│   ├── hooks/
│   │   └── useWeather.js    # Weather, geolocation, voice hooks
│   ├── utils/
│   │   └── weatherUtils.js  # API calls + helpers
│   ├── styles/
│   │   └── global.css       # All styles (CSS variables + components)
│   ├── App.js               # Root component
│   └── index.js             # Entry point
├── .env.example             # Environment template
└── package.json
```

---

## 🔧 Build for Production

```bash
npm run build
```

The optimized build will be in the `build/` folder.

---

## 🎨 Customization

### Theme Colors

Edit CSS variables in `src/styles/global.css`:

```css
:root {
  --accent-blue: #3b82f6;
  --accent-cyan: #22d3ee;
  --accent-violet: #8b5cf6;
  /* ... */
}
```

### Weather Animations

Modify particle counts and animation properties in `WeatherBackground.js`.

### Adding Real Weather Maps

Replace the `WeatherMap` placeholder with Leaflet + OpenWeatherMap tile layers:

```bash
npm install leaflet react-leaflet
```

---

## 🌐 API Used

| Endpoint | Description |
|----------|-------------|
| `/weather` | Current weather by city or coords |
| `/forecast` | 5-day / 3-hour forecast |
| `/air_pollution` | Air quality index & pollutants |

All from [OpenWeatherMap](https://openweathermap.org/api) (free tier available).

---

## 📱 PWA

The app includes a `manifest.json` for PWA support. To enable full offline support, add a service worker with `workbox`.

---

## 🛠️ Tech Stack

- **React 18** — functional components + hooks
- **CSS Variables** — full theming system
- **Web Speech API** — voice search
- **Geolocation API** — location detection
- **OpenWeatherMap API** — weather data
- **localStorage** — preferences persistence

---

*Built with ❤️ · Damon Earth Weather*
