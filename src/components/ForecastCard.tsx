import Image from 'next/image';
import { ForecastItem } from '@/lib/api';

interface ForecastCardProps {
  forecast: ForecastItem;
}

export default function ForecastCard({ forecast }: ForecastCardProps) {
  const day = new Date(forecast.dt).toLocaleDateString('en-US', { weekday: 'short' });

  return (
    <div className="rounded-xl shadow-md p-4 bg-white/20 backdrop-blur-sm border border-white/20 flex flex-col items-center gap-2 min-w-[90px] shrink-0 hover:scale-105 hover:bg-white/30 transition-all duration-200 cursor-default">
      <p className="text-white/80 text-xs font-medium uppercase tracking-wide">{day}</p>
      <Image
        src={`https://openweathermap.org/img/wn/${forecast.icon}@2x.png`}
        alt={forecast.description}
        width={40}
        height={40}
      />
      <div className="text-center">
        <p className="text-white font-semibold text-sm">{Math.round(forecast.temp.max)}°</p>
        <p className="text-white/60 text-xs">{Math.round(forecast.temp.min)}°</p>
      </div>
    </div>
  );
}
