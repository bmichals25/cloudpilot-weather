import { CurrentWeather } from '@/lib/api';

interface WeatherDetailsProps {
  weather: CurrentWeather;
}

function formatTime(unix: number) {
  return new Date(unix * 1000).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

function DetailItem({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-3">
      <span className="text-2xl">{icon}</span>
      <div>
        <p className="text-white/60 text-xs uppercase tracking-wide">{label}</p>
        <p className="text-white font-semibold text-sm mt-0.5">{value}</p>
      </div>
    </div>
  );
}

export default function WeatherDetails({ weather }: WeatherDetailsProps) {
  const visibilityKm = (weather.visibility / 1000).toFixed(1);

  return (
    <div className="fade-in">
      <h3 className="text-white/80 text-sm font-medium uppercase tracking-widest mb-3">Details</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <DetailItem icon="💧" label="Humidity" value={`${weather.humidity}%`} />
        <DetailItem icon="🌡️" label="Pressure" value={`${weather.pressure} hPa`} />
        <DetailItem icon="👁️" label="Visibility" value={`${visibilityKm} km`} />
        <DetailItem icon="💨" label="Wind Speed" value={`${Math.round(weather.windSpeed)} mph`} />
        <DetailItem icon="🌅" label="Sunrise" value={formatTime(weather.sunrise)} />
        <DetailItem icon="🌇" label="Sunset" value={formatTime(weather.sunset)} />
      </div>
    </div>
  );
}
