"use client";

import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { CategoryId } from "@/lib/types";

interface Step2QuantityProps {
  quantity: number;
  category?: CategoryId;
  otherDescription?: string;
  onQuantityChange: (value: number) => void;
  onDescriptionChange: (value: string) => void;
}

export function Step2Quantity({
  quantity,
  category,
  otherDescription = "",
  onQuantityChange,
  onDescriptionChange,
}: Step2QuantityProps) {
  const setQty = (next: number) => {
    onQuantityChange(Math.min(9999, Math.max(1, next)));
  };

  return (
    <div>
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl">
        ¿Cuántas piezas necesitas?
      </h2>
      <p className="mt-2 text-[var(--color-text-muted)]">
        Indica la cantidad aproximada para preparar tu cotización.
      </p>

      <div className="mt-8 flex items-center justify-center gap-4">
        <Button
          type="button"
          variant="secondary"
          aria-label="Disminuir"
          onClick={() => setQty(quantity - 1)}
          className="h-14 w-14 rounded-2xl p-0"
        >
          <Minus className="h-5 w-5" />
        </Button>
        <input
          type="number"
          inputMode="numeric"
          min={1}
          max={9999}
          value={quantity}
          onChange={(e) => setQty(Number(e.target.value) || 1)}
          className="h-20 w-36 rounded-2xl border border-[var(--color-border)] bg-white text-center text-4xl font-bold text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        />
        <Button
          type="button"
          variant="secondary"
          aria-label="Aumentar"
          onClick={() => setQty(quantity + 1)}
          className="h-14 w-14 rounded-2xl p-0"
        >
          <Plus className="h-5 w-5" />
        </Button>
      </div>
      <p className="mt-3 text-center text-xs text-[var(--color-text-muted)]">
        Mínimo 1 · Máximo 9999
      </p>

      {category === "otro" && (
        <div className="mt-8 space-y-2">
          <Label htmlFor="otherDescription">
            Descríbenos qué necesitas{" "}
            <span className="font-normal text-[var(--color-text-muted)]">
              (opcional)
            </span>
          </Label>
          <Textarea
            id="otherDescription"
            value={otherDescription}
            onChange={(e) => onDescriptionChange(e.target.value)}
            placeholder="Ej. terminals Zebra TC21, impresoras de recibos para puntos de venta..."
            maxLength={1000}
          />
        </div>
      )}
    </div>
  );
}
