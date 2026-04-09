'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import CurrentWeatherCard from '@/components/CurrentWeatherCard';
import ForecastList from '@/components/ForecastList';
import WeatherDetails from '@/components/WeatherDetails';
import SkeletonLoader from '@/components/SkeletonLoader';
import ErrorMessage from '@/components/ErrorMessage';
import EmptyState from '@/components/EmptyState';
import { getCurrentWeather, getForecast, CurrentWeather, ForecastItem } from '@/lib/api';

export default function Home() {
  const [weather, setWeather] = useState<CurrentWeather | null>(null);
  const [forecast, setForecast] = useState<ForecastItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastCoords, setLastCoords] = useState<{ lat: number; lon: number } | null>(null);

  async function fetchWeather(lat: number, lon: number) {
    setLoading(true);
    setError(null);
    setLastCoords({ lat, lon });
    try {
      const [currentWeather, forecastData] = await Promise.all([
        getCurrentWeather(lat, lon),
        getForecast(lat, lon),
      ]);
      setWeather(currentWeather);
      setForecast(forecastData);
    } catch {
      setError('Failed to fetch weather data. Please check your API key and try again.');
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  }

  function handleCitySelect(lat: number, lon: number, _cityName: string) {
    fetchWeather(lat, lon);
  }

  function handleRetry() {
    if (lastCoords) fetchWeather(lastCoords.lat, lastCoords.lon);
  }

  const showContent = !loading && !error && weather;
  const showEmpty = !loading && !error && !weather;

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-300 via-sky-400 to-blue-500 dark:from-slate-800 dark:via-slate-900 dark:to-slate-950 flex flex-col">
      <Header />

      <div className="flex-1 w-full px-4 pb-12 sm:px-6">
        <div className="mx-auto w-full max-w-full sm:max-w-xl lg:max-w-2xl space-y-5">

          {/* Search */}
          <SearchBar onCitySelect={handleCitySelect} />

          {/* States */}
          {loading && <SkeletonLoader />}

          {error && !loading && (
            <ErrorMessage message={error} onRetry={handleRetry} />
          )}

          {showContent && (
            <div className="animate-fade-in-up space-y-4">
              <CurrentWeatherCard weather={weather!} />
              {forecast.length > 0 && <ForecastList forecasts={forecast} />}
              <WeatherDetails weather={weather!} />
            </div>
          )}

          {showEmpty && <EmptyState />}
        </div>
      </div>
    </main>
  );
}
