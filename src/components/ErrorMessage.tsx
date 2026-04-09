interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="animate-fade-in-up rounded-2xl bg-red-500/20 backdrop-blur-sm border border-red-400/30 p-5 flex flex-col gap-3 shadow-md"
    >
      <div className="flex items-start gap-3">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-white flex-shrink-0 mt-0.5"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
          <path d="M12 8v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="16" r="1" fill="currentColor" />
        </svg>
        <div>
          <p className="text-sm font-semibold text-white">Something went wrong</p>
          <p className="text-sm text-white/80 mt-0.5">{message}</p>
        </div>
      </div>
      <button
        onClick={onRetry}
        className="self-start px-4 py-1.5 rounded-full bg-white/20 hover:bg-white/30 border border-white/30 text-white text-sm font-medium backdrop-blur-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        Try again
      </button>
    </div>
  );
}
