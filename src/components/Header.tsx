export default function Header() {
  return (
    <header className="w-full pt-6 pb-2 px-4">
      <div className="mx-auto max-w-2xl flex items-center gap-3">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10 flex-shrink-0 drop-shadow-md"
          aria-hidden="true"
        >
          {/* Sun */}
          <circle cx="14" cy="16" r="9" fill="url(#hdr-sun)" />
          {/* Cloud */}
          <ellipse cx="22" cy="30" rx="13" ry="10" fill="url(#hdr-cloud)" />
          <ellipse cx="31" cy="27" rx="11" ry="9" fill="url(#hdr-cloud)" />
          <ellipse cx="26" cy="22" rx="10" ry="10" fill="url(#hdr-cloud)" />
          <defs>
            <linearGradient id="hdr-sun" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id="hdr-cloud" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.85" />
            </linearGradient>
          </defs>
        </svg>

        <div>
          <h1 className="text-2xl font-bold text-white drop-shadow leading-tight">
            CloudWeather
          </h1>
          <p className="text-xs text-white/70 tracking-wide">
            Your window to the sky
          </p>
        </div>
      </div>
    </header>
  );
}
