import { ForecastItem } from '@/lib/api';
import ForecastCard from './ForecastCard';

interface ForecastListProps {
  forecasts: ForecastItem[];
}

export default function ForecastList({ forecasts }: ForecastListProps) {
  return (
    <div className="fade-in">
      <h3 className="text-white/80 text-sm font-medium uppercase tracking-widest mb-3">5-Day Forecast</h3>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {forecasts.map((f, i) => (
          <ForecastCard key={i} forecast={f} />
        ))}
      </div>
    </div>
  );
}
