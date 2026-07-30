import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

/** Replace inner mark with official Chekkos SVG when available. */
export function Logo({ className }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span
        aria-hidden
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-primary)] text-sm font-bold text-white"
      >
        C
      </span>
      <div className="leading-tight">
        <p className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[var(--color-primary)]">
          Chekkos
        </p>
        <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
          México · Cotizador
        </p>
      </div>
    </div>
  );
}
