"use client";

import { BUDGETS } from "@/lib/schema";
import type { BudgetRange } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Step3BudgetProps {
  value?: BudgetRange;
  onChange: (value: BudgetRange) => void;
}

export function Step3Budget({ value, onChange }: Step3BudgetProps) {
  return (
    <div>
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl">
        Presupuesto aproximado
      </h2>
      <p className="mt-2 text-[var(--color-text-muted)]">
        Esto nos ayuda a proponerte la mejor solución.
      </p>
      <div className="mt-6 grid gap-3">
        {BUDGETS.map((item) => {
          const selected = value === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={cn(
                "min-h-16 rounded-2xl border px-5 py-4 text-left text-base font-semibold transition-all",
                selected
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white shadow-[var(--shadow-md)]"
                  : "border-[var(--color-border)] bg-white text-[var(--color-text)] hover:border-[var(--color-primary-light)]",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
