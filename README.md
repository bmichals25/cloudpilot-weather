# CloudPilot Weather

A clean, responsive weather app built with Next.js 16 and Tailwind CSS. Search any city to get current conditions, a 5-day forecast, and detailed weather metrics — all powered by the OpenWeatherMap API.

## Features

- City autocomplete search with debouncing
- Current conditions: temperature (°F/°C toggle), feels like, humidity, wind
- 5-day daily forecast (aggregated from 3-hour intervals)
- Weather details: pressure, visibility, sunrise, sunset
- Condition-aware card gradients (Clear, Rain, Snow, Thunderstorm, etc.)
- Loading skeletons, error messages with retry, and empty state
- 10-second API timeout with user-friendly errors
- Dark mode support

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Styling | Tailwind CSS v4 |
| Language | TypeScript |
| Weather Data | OpenWeatherMap API |
| Images | next/image with remote optimization |

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Add your API key

Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_OPENWEATHER_API_KEY=your_api_key_here
```

Get a free API key at [openweathermap.org/api](https://openweathermap.org/api). The free tier covers the Current Weather and 5-Day Forecast endpoints used by this app.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Deployment

### Vercel (recommended)

1. Push the repo to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Add `NEXT_PUBLIC_OPENWEATHER_API_KEY` as an environment variable in the Vercel dashboard
4. Deploy — Vercel handles the build automatically

### Other platforms

```bash
npm run build
npm run start
```

Set the `NEXT_PUBLIC_OPENWEATHER_API_KEY` environment variable on your hosting provider before deploying.

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Root page — state management and layout
│   ├── layout.tsx        # App shell with fonts and metadata
│   └── globals.css       # Global styles and Tailwind imports
├── components/
│   ├── SearchBar.tsx     # Debounced city search with autocomplete
│   ├── CurrentWeatherCard.tsx  # Main weather card with unit toggle
│   ├── ForecastList.tsx  # Horizontal 5-day forecast strip
│   ├── ForecastCard.tsx  # Single forecast day card
│   ├── WeatherDetails.tsx # Detail grid (pressure, visibility, etc.)
│   ├── SkeletonLoader.tsx # Loading placeholder
│   ├── ErrorMessage.tsx  # Error display with retry
│   ├── EmptyState.tsx    # Initial empty state illustration
│   └── Header.tsx        # App header
└── lib/
    └── api.ts            # OpenWeatherMap API functions with timeout handling
```
