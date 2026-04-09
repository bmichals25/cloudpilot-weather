const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY || '';
const BASE_URL = 'https://api.openweathermap.org';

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

export async function searchCities(query: string): Promise<City[]> {
  if (!query.trim()) return [];
  const res = await fetch(
    `${BASE_URL}/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=5&appid=${API_KEY}`
  );
  if (!res.ok) throw new Error('Failed to search cities');
  return res.json();
}

export async function getCurrentWeather(lat: number, lon: number): Promise<CurrentWeather> {
  const res = await fetch(
    `${BASE_URL}/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=imperial`
  );
  if (!res.ok) throw new Error('Failed to fetch weather');
  const data = await res.json();
  return {
    city: data.name,
    country: data.sys.country,
    temp: data.main.temp,
    feelsLike: data.main.feels_like,
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    pressure: data.main.pressure,
    visibility: data.visibility,
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
    condition: data.weather[0].main,
  };
}

export async function getForecast(lat: number, lon: number): Promise<ForecastItem[]> {
  const res = await fetch(
    `${BASE_URL}/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=imperial`
  );
  if (!res.ok) throw new Error('Failed to fetch forecast');
  const data = await res.json();

  // Group by date and extract daily highs/lows
  const dailyMap: Record<string, { temps: number[]; icons: string[]; descriptions: string[] }> = {};
  for (const item of data.list) {
    const date = new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    if (!dailyMap[date]) dailyMap[date] = { temps: [], icons: [], descriptions: [] };
    dailyMap[date].temps.push(item.main.temp);
    dailyMap[date].icons.push(item.weather[0].icon);
    dailyMap[date].descriptions.push(item.weather[0].description);
  }

  return Object.entries(dailyMap)
    .slice(0, 5)
    .map(([date, { temps, icons, descriptions }]) => ({
      dt: Date.parse(date),
      temp: { min: Math.min(...temps), max: Math.max(...temps) },
      icon: icons[Math.floor(icons.length / 2)],
      description: descriptions[Math.floor(descriptions.length / 2)],
    }));
}
