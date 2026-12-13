
import { useWeather } from '../context/WeatherContext';
import SearchBar from './SearchBar';
import WeatherCard from './WeatherCard';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import { CloudSun } from 'lucide-react';
import { fetchWeather } from '../utils/weatherApi';

export default function WeatherDashboard() {
  const { state, dispatch } = useWeather();
  const { weather, loading, error } = state;

  const handleRetry = async () => {
    if (!state.searchedCity) return;

    dispatch({ type: 'FETCH_START' });

    try {
      const data = await fetchWeather(state.searchedCity);
      dispatch({ type: 'FETCH_SUCCESS', payload: data });
    } catch (err) {
      dispatch({ type: 'FETCH_ERROR', payload: err.message });
    }
  };

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <span className="brand-icon"><CloudSun size={25} /></span>
          <span>SkyCast</span>
        </div>
        <span className="live-label">LIVE WEATHER</span>
      </header>

      <section className="dashboard-intro">
        <span className="intro-label">WEATHER AT A GLANCE</span>
        <h1>Know your <span>weather.</span></h1>
        <p>Search any city to discover its current weather conditions.</p>
      </section>

      <SearchBar />

      {loading && <LoadingSpinner />}

      {!loading && error && (
        <ErrorMessage message={error} onRetry={handleRetry} />
      )}

      {!loading && !error && weather && (
        <WeatherCard weather={weather} />
      )}

      {!loading && !error && !weather && (
        <section className="welcome-card">
          <CloudSun size={55} />
          <h2>What's the weather like today?</h2>
          <p>Enter a city name above to get live weather updates.</p>
        </section>
      )}

      <footer className="dashboard-footer">
        Weather data provided by OpenWeatherMap
      </footer>
    </main>
  );
}
