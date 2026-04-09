const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY || '';
const BASE_URL = 'https://api.openweathermap.org';
const TIMEOUT_MS = 10_000;

export interface City {
  name: string;
  state?: string;
  country: string;
  lat: number;
  lon: number;
}

export interface CurrentWeather {
  city: string;
  country: string;
  temp: number;
  feelsLike: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  pressure: number;
  visibility: number;
  sunrise: number;
  sunset: number;
  condition: string;
}

export interface ForecastItem {
  dt: number;
  temp: { min: number; max: number };
  icon: string;
  description: string;
}

function fetchWithTimeout(url: string): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  return fetch(url, { signal: controller.signal }).finally(() => clearTimeout(timer));
}

function checkApiKey() {
  if (!API_KEY) {
    throw new Error('No API key configured. Add NEXT_PUBLIC_OPENWEATHER_API_KEY to .env.local');
  }
}

export async function searchCities(query: string): Promise<City[]> {
  if (!query.trim()) return [];
  checkApiKey();
  try {
    const res = await fetchWithTimeout(
      `${BASE_URL}/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=5&appid=${API_KEY}`
    );
    if (!res.ok) throw new Error('Failed to search cities');
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error('Search timed out. Please try again.');
    }
    throw err;
  }
}

export async function getCurrentWeather(lat: number, lon: number): Promise<CurrentWeather> {
  checkApiKey();
  try {
    const res = await fetchWithTimeout(
      `${BASE_URL}/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=imperial`
    );
    if (!res.ok) {
      if (res.status === 401) throw new Error('Invalid API key. Check your NEXT_PUBLIC_OPENWEATHER_API_KEY.');
      throw new Error('Failed to fetch weather data');
    }
    const data = await res.json();
    return {
      city: data.name ?? 'Unknown',
      country: data.sys?.country ?? '',
      temp: data.main?.temp ?? 0,
      feelsLike: data.main?.feels_like ?? 0,
      description: data.weather?.[0]?.description ?? 'N/A',
      icon: data.weather?.[0]?.icon ?? '01d',
      humidity: data.main?.humidity ?? 0,
      windSpeed: data.wind?.speed ?? 0,
      pressure: data.main?.pressure ?? 0,
      visibility: data.visibility ?? 0,
      sunrise: data.sys?.sunrise ?? 0,
      sunset: data.sys?.sunset ?? 0,
      condition: data.weather?.[0]?.main ?? 'Clear',
    };
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error('Request timed out. Please check your connection and try again.');
    }
    throw err;
  }
}

export async function getForecast(lat: number, lon: number): Promise<ForecastItem[]> {
  checkApiKey();
  try {
    const res = await fetchWithTimeout(
      `${BASE_URL}/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=imperial`
    );
    if (!res.ok) {
      if (res.status === 401) throw new Error('Invalid API key. Check your NEXT_PUBLIC_OPENWEATHER_API_KEY.');
      throw new Error('Failed to fetch forecast data');
    }
    const data = await res.json();
    const list = Array.isArray(data.list) ? data.list : [];

    // Group 3-hour intervals by calendar date, tracking the earliest timestamp per day
    const dailyMap: Record<string, { dt: number; temps: number[]; icons: string[]; descriptions: string[] }> = {};
    for (const item of list) {
      if (!item?.dt || !item?.main || !item?.weather?.[0]) continue;
      const dateKey = new Date(item.dt * 1000).toISOString().slice(0, 10);
      if (!dailyMap[dateKey]) {
        dailyMap[dateKey] = { dt: item.dt, temps: [], icons: [], descriptions: [] };
      }
      dailyMap[dateKey].temps.push(item.main.temp);
      dailyMap[dateKey].icons.push(item.weather[0].icon ?? '01d');
      dailyMap[dateKey].descriptions.push(item.weather[0].description ?? '');
    }

    return Object.values(dailyMap)
      .slice(0, 5)
      .map(({ dt, temps, icons, descriptions }) => ({
        dt,
        temp: { min: Math.min(...temps), max: Math.max(...temps) },
        icon: icons[Math.floor(icons.length / 2)],
        description: descriptions[Math.floor(descriptions.length / 2)],
      }));
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error('Request timed out. Please check your connection and try again.');
    }
    throw err;
  }
}
