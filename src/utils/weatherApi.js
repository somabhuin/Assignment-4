
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export async function fetchWeather(city) {
  if (!API_KEY) {
    throw new Error('Weather API key is missing. Check your .env file.');
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('City not found. Please check the city name.');
    }

    if (response.status === 401) {
      throw new Error('Invalid API key or API key not activated yet.');
    }

    throw new Error(data.message || 'Unable to fetch weather data.');
  }

  return data;
}
