// components/SearchBar/SearchBar.js
import React, { useState, useRef, useEffect } from 'react';
import { useVoiceSearch, useGeolocation } from '../../hooks/useWeather';

const SearchBar = ({ onSearch, onLocationSearch, recentSearches, onRemoveRecent }) => {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);
  const wrapperRef = useRef(null);

  const handleVoiceResult = (transcript) => {
    setQuery(transcript);
    if (transcript.trim()) onSearch(transcript.trim());
  };

  const { startListening, listening } = useVoiceSearch(handleVoiceResult);
  const { getLocation, locLoading } = useGeolocation();

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (city) => {
    setQuery(city);
    onSearch(city);
    setShowSuggestions(false);
  };

  const handleLocationClick = () => {
    getLocation(onLocationSearch);
  };

  const filteredSuggestions = recentSearches.filter(s =>
    s.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="search-section" aria-label="Weather search">
      <div className="search-wrapper" ref={wrapperRef}>
        <form className="search-container" onSubmit={handleSubmit} role="search">
          <span className="search-icon" aria-hidden="true">🔍</span>
          <input
            ref={inputRef}
            className="search-input"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            placeholder="Search city, country…"
            aria-label="Search city"
            autoComplete="off"
            spellCheck="false"
          />
          <button
            type="button"
            className={`voice-btn ${listening ? 'listening' : ''}`}
            onClick={startListening}
            aria-label="Voice search"
            title="Voice search"
          >
            🎙️
          </button>
          <button type="submit" className="search-btn" aria-label="Search weather">
            Search
          </button>
        </form>

        {/* Suggestions */}
        {showSuggestions && filteredSuggestions.length > 0 && (
          <div className="search-suggestions" role="listbox" aria-label="Recent searches">
            {filteredSuggestions.map((city) => (
              <div
                key={city}
                className="suggestion-item"
                role="option"
                onClick={() => handleSuggestionClick(city)}
              >
                <span className="suggestion-icon" aria-hidden="true">🕐</span>
                <span className="suggestion-text">{city}</span>
                <button
                  className="suggestion-remove"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveRecent(city);
                  }}
                  aria-label={`Remove ${city} from recent searches`}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Location button */}
      <button
        className="location-btn"
        onClick={handleLocationClick}
        disabled={locLoading}
        aria-label="Use my current location"
      >
        {locLoading ? '⏳' : '📍'} {locLoading ? 'Detecting location…' : 'Use my location'}
      </button>
    </section>
  );
};

export default SearchBar;
