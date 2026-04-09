'use client';

import { useState } from 'react';
import { CurrentWeather } from '@/lib/api';

interface CurrentWeatherCardProps {
  weather: CurrentWeather;
}

const conditionGradients: Record<string, string> = {
  Clear: 'from-amber-400 via-orange-300 to-sky-400',
  Clouds: 'from-slate-400 via-gray-300 to-slate-500',
  Rain: 'from-slate-600 via-blue-500 to-slate-700',
  Drizzle: 'from-blue-400 via-slate-400 to-blue-500',
  Thunderstorm: 'from-gray-700 via-purple-600 to-gray-800',
  Snow: 'from-blue-100 via-white to-sky-200',
  Mist: 'from-gray-300 via-slate-200 to-gray-400',
  Fog: 'from-gray-300 via-slate-200 to-gray-400',
  Haze: 'from-yellow-200 via-orange-100 to-yellow-300',
};

function toC(f: number) {
  return ((f - 32) * 5) / 9;
}

function formatTime(unix: number) {
  return new Date(unix * 1000).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export default function CurrentWeatherCard({ weather }: CurrentWeatherCardProps) {
  const [isCelsius, setIsCelsius] = useState(false);

  const displayTemp = (f: number) =>
    isCelsius ? `${Math.round(toC(f))}°C` : `${Math.round(f)}°F`;

  const gradient = conditionGradients[weather.condition] ?? 'from-sky-400 via-blue-300 to-indigo-400';

  return (
    <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${gradient} p-6 shadow-2xl text-white fade-in`}>
      <div className="absolute inset-0 bg-black/10" />
      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-3xl font-bold drop-shadow">{weather.city}</h2>
            <p className="text-white/80 text-sm mt-0.5">{weather.country}</p>
          </div>
          <img
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt={weather.description}
            className="w-16 h-16 drop-shadow-lg"
          />
        </div>

        <div className="mt-4 flex items-end gap-4">
          <span className="text-7xl font-thin tracking-tight drop-shadow-lg">
            {displayTemp(weather.temp)}
          </span>
          <button
            onClick={() => setIsCelsius(!isCelsius)}
            className="mb-3 px-3 py-1 rounded-full bg-white/20 hover:bg-white/30 text-sm font-medium backdrop-blur-sm transition-colors border border-white/30"
          >
            {isCelsius ? '°F' : '°C'}
          </button>
        </div>

        <p className="capitalize text-white/90 text-lg mt-1">{weather.description}</p>

        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 text-center">
            <p className="text-white/70 text-xs">Feels like</p>
            <p className="font-semibold text-sm mt-1">{displayTemp(weather.feelsLike)}</p>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 text-center">
            <p className="text-white/70 text-xs">Humidity</p>
            <p className="font-semibold text-sm mt-1">{weather.humidity}%</p>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 text-center">
            <p className="text-white/70 text-xs">Wind</p>
            <p className="font-semibold text-sm mt-1">{Math.round(weather.windSpeed)} mph</p>
          </div>
        </div>
      </div>
    </div>
  );
}
