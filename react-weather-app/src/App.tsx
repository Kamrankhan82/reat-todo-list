import { useState } from 'react'
import './App.css'

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [locations, setLocations] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const weatherAPI = 'https://api.openweathermap.org/data/3.0/onecall?lat={lat}&lon={lon}&appid=79158c6cb6ceeda2f11a41fd1411104b';
  const geoAPI = 'http://api.openweathermap.org/geo/1.0/direct?q={city-name}&limit=10&appid=79158c6cb6ceeda2f11a41fd1411104b';

  const handleSearch = (value: string) => {
    setCity(value);
    if (value.trim().length === 0) {
      setLocations([]);
      setShowDropdown(false);
      return;
    }
    fetch(geoAPI.replace('{city-name}', value))
      .then(res => res.json())
      .then(response => {
        setLocations(response);
        setShowDropdown(response.length > 0);
      })
      .catch(e => console.error(e));
  };

  const fetchWeather = (lat, lon) => {
      fetch(weatherAPI.replace('{lon}', lon).replace('{lat}', lat))
      .then(res => res.json())
      .then(response => {
        console.log(response);
      })
      .catch(e => console.error(e));
  };

  const handleSelect = (location: any) => {
    fetchWeather(location.lon, location.lat);
    const label = [location.name, location.state, location.country].filter(Boolean).join(', ');
    setCity(label);
    setShowDropdown(false);
    setLocations([]);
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
          <div>
            <h2>{weather.name}</h2>
            <p>{weather.weather[0].description}</p>
            <p>{weather.main.temp}</p>
          </div>
        )}
      </section>
    </>
  )
}

export default App
