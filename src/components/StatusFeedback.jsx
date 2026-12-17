import { Loader2, AlertCircle } from 'lucide-react';

export function LoadingState({ label = 'Loading data...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-slate-300">
      <Loader2 className="h-8 w-8 animate-spin text-cyanbrand-400" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}

export function ErrorBanner({ message, onRetry }) {
  return (
    <div className="glass-card flex flex-col items-start justify-between gap-4 rounded-2xl border-rose-400/30 p-6 sm:flex-row sm:items-center">
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
        <div>
          <p className="text-sm font-semibold text-white">Unable to load live data</p>
          <p className="mt-1 text-xs text-slate-300">{message}</p>
        </div>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-lg border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
        >
          Retry
        </button>
      )}
    </div>
  );
}
