"use client";

import type { ComponentType } from "react";
import {
  Barcode,
  Cpu,
  Network,
  Printer,
  Radio,
  MoreHorizontal,
} from "lucide-react";
import { CATEGORIES } from "@/lib/schema";
import type { CategoryId } from "@/lib/types";
import { cn } from "@/lib/utils";

const icons: Record<CategoryId, ComponentType<{ className?: string }>> = {
  lectores: Barcode,
  impresoras: Printer,
  rfid: Radio,
  redes: Network,
  computadoras: Cpu,
  otro: MoreHorizontal,
};

interface Step1CategoryProps {
  value?: CategoryId;
  onChange: (value: CategoryId) => void;
}

export function Step1Category({ value, onChange }: Step1CategoryProps) {
  return (
    <div>
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl">
        ¿Qué buscas?
      </h2>
      <p className="mt-2 text-[var(--color-text-muted)]">
        Elige la categoría que mejor describe tu necesidad.
      </p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {CATEGORIES.map((cat) => {
          const Icon = icons[cat.id];
          const selected = value === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onChange(cat.id)}
              className={cn(
                "flex min-h-[120px] flex-col items-start rounded-2xl border bg-white p-4 text-left transition-all",
                selected
                  ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)] shadow-[var(--shadow-md)]"
                  : "border-[var(--color-border)] hover:border-[var(--color-primary-light)] hover:shadow-[var(--shadow-sm)]",
              )}
            >
              <span
                className={cn(
                  "mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl",
                  selected
                    ? "bg-[var(--color-primary)] text-white"
                    : "bg-[var(--color-bg-muted)] text-[var(--color-primary)]",
                )}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="font-semibold text-[var(--color-text)]">
                {cat.label}
              </span>
              <span className="mt-1 text-xs text-[var(--color-text-muted)]">
                {cat.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
