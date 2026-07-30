"use client";

import { TIMINGS } from "@/lib/schema";
import type { TimingId } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Step4TimingProps {
  value?: TimingId;
  onChange: (value: TimingId) => void;
}

export function Step4Timing({ value, onChange }: Step4TimingProps) {
  return (
    <div>
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl">
        ¿Cuándo lo necesitas?
      </h2>
      <p className="mt-2 text-[var(--color-text-muted)]">
        Así priorizamos tu atención con el equipo de ventas.
      </p>
      <div className="mt-6 grid gap-3">
        {TIMINGS.map((item) => {
          const selected = value === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={cn(
                "rounded-2xl border px-5 py-4 text-left transition-all",
                selected
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white shadow-[var(--shadow-md)]"
                  : "border-[var(--color-border)] bg-white hover:border-[var(--color-primary-light)]",
              )}
            >
              <span className="block text-base font-semibold">{item.label}</span>
              <span
                className={cn(
                  "mt-1 block text-sm",
                  selected ? "text-white/85" : "text-[var(--color-text-muted)]",
                )}
              >
                {item.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
