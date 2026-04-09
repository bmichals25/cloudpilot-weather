export default function EmptyState() {
  return (
    <div className="animate-fade-in flex flex-col items-center gap-6 py-10 text-center">
      <svg
        viewBox="0 0 160 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-40 h-32 drop-shadow-lg"
        aria-hidden="true"
      >
        {/* Sun */}
        <circle cx="50" cy="42" r="22" fill="url(#es-sun)" />
        {/* Sun rays */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
          <line
            key={i}
            x1={50 + 26 * Math.cos((deg * Math.PI) / 180)}
            y1={42 + 26 * Math.sin((deg * Math.PI) / 180)}
            x2={50 + 33 * Math.cos((deg * Math.PI) / 180)}
            y2={42 + 33 * Math.sin((deg * Math.PI) / 180)}
            stroke="#fde68a"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.8"
          />
        ))}
        {/* Cloud */}
        <ellipse cx="92" cy="82" rx="36" ry="24" fill="url(#es-cloud)" />
        <ellipse cx="116" cy="76" rx="26" ry="22" fill="url(#es-cloud)" />
        <ellipse cx="100" cy="68" rx="22" ry="22" fill="url(#es-cloud)" />
        <ellipse cx="76" cy="72" rx="20" ry="18" fill="url(#es-cloud)" />
        {/* Rain drops */}
        <rect x="78" y="102" width="3" height="9" rx="2" fill="#7dd3fc" opacity="0.7" />
        <rect x="92" y="108" width="3" height="9" rx="2" fill="#7dd3fc" opacity="0.6" />
        <rect x="106" y="102" width="3" height="9" rx="2" fill="#7dd3fc" opacity="0.7" />
        <defs>
          <linearGradient id="es-sun" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="es-cloud" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.8" />
          </linearGradient>
        </defs>
      </svg>

      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold text-white drop-shadow">
          What&apos;s the weather like?
        </h2>
        <p className="text-sm text-white/70 max-w-xs">
          Search for any city to get the current conditions and a 5-day forecast.
        </p>
      </div>
    </div>
  );
}
