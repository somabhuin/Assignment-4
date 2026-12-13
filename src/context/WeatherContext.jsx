
import { createContext, useContext, useReducer } from 'react';

const WeatherContext = createContext(null);

const initialState = {
  weather: null,
  loading: false,
  error: '',
  searchedCity: '',
};

function weatherReducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return {
        ...state,
        loading: true,
        error: '',
      };

    case 'FETCH_SUCCESS':
      return {
        ...state,
        loading: false,
        weather: action.payload,
        searchedCity: action.payload.name,
        error: '',
      };

    case 'FETCH_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
}

export function WeatherProvider({ children }) {
  const [state, dispatch] = useReducer(weatherReducer, initialState);

  return (
    <WeatherContext.Provider value={{ state, dispatch }}>
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather() {
  const context = useContext(WeatherContext);

  if (!context) {
    throw new Error('useWeather must be used inside WeatherProvider');
  }

  return context;
}
