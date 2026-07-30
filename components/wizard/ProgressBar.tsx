interface ProgressBarProps {
  step: number;
  total?: number;
}

export function ProgressBar({ step, total = 5 }: ProgressBarProps) {
  const clamped = Math.min(Math.max(step, 1), total);
  const pct = (clamped / total) * 100;

  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-[var(--color-text)]">
          Paso {clamped} de {total}
        </span>
        <span className="text-[var(--color-text-muted)]">{Math.round(pct)}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[var(--color-border)]">
        <div
          className="h-full rounded-full bg-[var(--color-primary)] transition-all duration-300 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
