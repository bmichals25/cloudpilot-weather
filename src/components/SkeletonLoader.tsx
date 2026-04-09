export default function SkeletonLoader() {
  return (
    <div className="space-y-4 animate-pulse">
      {/* Current weather skeleton */}
      <div className="rounded-3xl bg-white/20 p-6 h-64">
        <div className="flex justify-between">
          <div className="space-y-2">
            <div className="h-8 w-40 bg-white/30 rounded-lg" />
            <div className="h-4 w-20 bg-white/20 rounded-lg" />
          </div>
          <div className="h-16 w-16 bg-white/30 rounded-full" />
        </div>
        <div className="mt-6 h-16 w-48 bg-white/30 rounded-lg" />
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-14 bg-white/20 rounded-xl" />
          ))}
        </div>
      </div>

      {/* Forecast skeleton */}
      <div className="flex gap-3 overflow-hidden">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-xl bg-white/20 p-4 h-28 min-w-[90px] shrink-0" />
        ))}
      </div>

      {/* Details skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-16 bg-white/20 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
