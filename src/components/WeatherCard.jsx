
import {
  Droplets,
  Wind,
  Sunrise,
  Sunset,
  MapPin,
  Thermometer,
} from 'lucide-react';

export default function WeatherCard({ weather }) {
  const formatTime = (timestamp, timezone) => {
    return new Date((timestamp + timezone) * 1000)
      .toLocaleTimeString('en-IN', {
        timeZone: 'UTC',
        hour: '2-digit',
        minute: '2-digit',
      });
  };

  const weatherIcon = weather.weather[0].icon;

  return (
    <section className="weather-card">
      <div className="weather-location">
        <MapPin size={18} />
        <span>{weather.name}, {weather.sys.country}</span>
      </div>

      <div className="weather-main">
        <div>
          <span className="weather-label">CURRENT WEATHER</span>
          <h1>{Math.round(weather.main.temp)}°C</h1>
          <p>{weather.weather[0].description}</p>
          <span className="feels-like">
            Feels like {Math.round(weather.main.feels_like)}°C
          </span>
        </div>

        <img
          src={`https://openweathermap.org/img/wn/${weatherIcon}@4x.png`}
          alt={weather.weather[0].description}
          className="weather-icon"
        />
      </div>

      <div className="weather-divider" />

      <div className="weather-stats">
        <div className="weather-stat">
          <Thermometer />
          <span>Temperature</span>
          <strong>{Math.round(weather.main.temp)}°C</strong>
        </div>

        <div className="weather-stat">
          <Droplets />
          <span>Humidity</span>
          <strong>{weather.main.humidity}%</strong>
        </div>

        <div className="weather-stat">
          <Wind />
          <span>Wind Speed</span>
          <strong>{weather.wind.speed} m/s</strong>
        </div>

        <div className="weather-stat">
          <Sunrise />
          <span>Sunrise</span>
          <strong>{formatTime(weather.sys.sunrise, weather.timezone)}</strong>
        </div>

        <div className="weather-stat">
          <Sunset />
          <span>Sunset</span>
          <strong>{formatTime(weather.sys.sunset, weather.timezone)}</strong>
        </div>
      </div>
    </section>
  );
}
