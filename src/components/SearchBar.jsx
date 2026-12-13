
import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { useWeather } from '../context/WeatherContext';
import { fetchWeather } from '../utils/weatherApi';

export default function SearchBar() {
  const [city, setCity] = useState('');
  const { dispatch } = useWeather();

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!city.trim()) {
      dispatch({
        type: 'FETCH_ERROR',
        payload: 'Please enter a city name.',
      });
      return;
    }

    dispatch({ type: 'FETCH_START' });

    try {
      const data = await fetchWeather(city.trim());
      dispatch({ type: 'FETCH_SUCCESS', payload: data });
      setCity('');
    } catch (error) {
      dispatch({
        type: 'FETCH_ERROR',
        payload: error.message,
      });
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <MapPin size={20} />
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Search city, e.g. Mumbai"
        aria-label="Search city"
      />
      <button type="submit">
        <Search size={18} />
        <span>Search</span>
      </button>
    </form>
  );
}
