'use client';

import { useState, useEffect, useRef } from 'react';
import { searchCities, City } from '@/lib/api';

interface SearchBarProps {
  onCitySelect: (lat: number, lon: number, cityName: string) => void;
}

export default function SearchBar({ onCitySelect }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setOpen(false);
      return;
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const cities = await searchCities(query);
        setResults(cities);
        setOpen(true);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleSelect(city: City) {
    onCitySelect(city.lat, city.lon, city.name);
    setQuery('');
    setOpen(false);
    setResults([]);
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-xl mx-auto">
      <div className="flex items-center bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl px-4 py-3 gap-3 shadow-lg focus-within:ring-2 focus-within:ring-white/60 focus-within:border-white/50 transition-all">
        <svg className="w-5 h-5 text-white/70 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
        <input
          id="city-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a city..."
          aria-label="Search for a city"
          aria-autocomplete="list"
          aria-expanded={open && results.length > 0}
          aria-controls="city-suggestions"
          autoComplete="off"
          className="flex-1 bg-transparent text-white placeholder-white/50 outline-none focus-visible:outline-none text-base"
        />
        {loading && (
          <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin shrink-0" />
        )}
      </div>

      {open && (
        <div id="city-suggestions" role="listbox" aria-label="City suggestions" className="animate-slide-down absolute top-full mt-2 w-full bg-white/95 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden z-50 border border-white/20">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-gray-500">No cities found</p>
          ) : (
            results.map((city, i) => (
              <button
                key={i}
                role="option"
                aria-selected={false}
                onClick={() => handleSelect(city)}
                className="w-full text-left px-4 py-3 hover:bg-sky-50 focus:bg-sky-50 focus:outline-none transition-colors flex items-center gap-2 border-b last:border-b-0 border-gray-100"
              >
                <svg className="w-4 h-4 text-sky-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 0 1-2.828 0l-4.243-4.243a8 8 0 1 1 11.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
                </svg>
                <span className="font-medium text-gray-800">{city.name}</span>
                {city.state && <span className="text-gray-500 text-sm">{city.state},</span>}
                <span className="text-gray-400 text-sm ml-auto">{city.country}</span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
