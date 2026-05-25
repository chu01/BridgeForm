interface ProgressBarProps {
  current: number;
  total: number;
  section: string;
}

export function ProgressBar({ current, total, section }: ProgressBarProps) {
  const pct = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <div className="mb-10">
      <div className="mb-3 flex items-center justify-between gap-4">
        <span className="text-sm font-medium text-[var(--foreground)]">{section}</span>
        <span className="text-sm tabular-nums text-[var(--muted-soft)]">
          {current} of {total}
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-[var(--border-subtle)]">
        <div
          className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
      <p className="mt-2 text-xs text-[var(--muted-soft)]">{pct}% complete</p>
    </div>
  );
}
