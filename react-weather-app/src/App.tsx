import { useRef, useState } from 'react'
import './App.css'

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [locations, setLocations] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Change this line:
  const weatherAPI = 'https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&units=metric&appid=79158c6cb6ceeda2f11a41fd1411104b';
  const geoAPI = 'http://api.openweathermap.org/geo/1.0/direct?q={city-name}&limit=10&appid=79158c6cb6ceeda2f11a41fd1411104b';

  const handleSearch = (value: string) => {
    setCity(value);

    // Clear any pending fetch so we only call the API after the user stops typing
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (value.trim().length === 0) {
      setLocations([]);
      setShowDropdown(false);
      return;
    }

    debounceRef.current = setTimeout(() => {
      fetch(geoAPI.replace('{city-name}', value))
        .then(res => res.json())
        .then(response => {
          setLocations(response);
          setShowDropdown(response.length > 0);
        })
        .catch(e => console.error(e));
    }, 400);
  };

  const fetchWeather = (lat: string, lon: string) => {
      fetch(weatherAPI.replace('{lon}', lon).replace('{lat}', lat))
      .then(res => res.json())
      .then(response => {
        setWeather(response);
      })
      .catch(e => console.error(e));
  };

  const handleSelect = (location: any) => {
    fetchWeather(location.lat, location.lon);
    const label = [location.name, location.state, location.country].filter(Boolean).join(', ');
    setCity(label);
    setShowDropdown(false);
    setLocations([]);
  };

  const getWeatherIcon = (condition: string): string => {
    const icons: Record<string, string> = {
      Clear: '☀️', Clouds: '☁️', Rain: '🌧️', Drizzle: '🌦️',
      Thunderstorm: '⛈️', Snow: '❄️', Mist: '🌫️', Fog: '🌫️',
      Haze: '🌫️', Smoke: '🌫️', Dust: '🌪️', Sand: '🌪️',
    };
    return icons[condition] ?? '🌡️';
  };

  return (
    <>
      <section id="center">
        <div className="search-wrapper">
          <input
            type="text"
            placeholder="Enter city name…"
            value={city}
            onChange={(e) => handleSearch(e.target.value)}
            onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
            onFocus={() => locations.length > 0 && setShowDropdown(true)}
            autoComplete="off"
          />

          {showDropdown && (
            <div className="search-autocomplete">
              <ul>
                {locations.map((location, index) => (
                  <li
                    key={`${location.lat}-${location.lon}-${index}`}
                    onMouseDown={() => handleSelect(location)}
                  >
                    <span className="location-name">{location.name}</span>
                    <span className="location-meta">
                      {[location.state, location.country].filter(Boolean).join(', ')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {weather && (
          <div className="weather-card">
            <div className="weather-icon">{getWeatherIcon(weather.weather[0].main)}</div>
            <h2 className="weather-city">{weather.name}, {weather.sys?.country}</h2>
            <div className="weather-temp">
              <span className="weather-temp-value">{Math.round(weather.main.temp)}</span>
              <span className="weather-temp-unit">°C</span>
            </div>
            <span className="weather-description">{weather.weather[0].description}</span>
            <div className="weather-details">
              <div className="weather-detail-item">
                <span className="detail-label">Feels like</span>
                <span className="detail-value">{Math.round(weather.main.feels_like)}°C</span>
              </div>
              <div className="weather-detail-item">
                <span className="detail-label">Humidity</span>
                <span className="detail-value">{weather.main.humidity}%</span>
              </div>
              <div className="weather-detail-item">
                <span className="detail-label">Wind</span>
                <span className="detail-value">{Math.round(weather.wind.speed)} m/s</span>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  )
}

export default App
