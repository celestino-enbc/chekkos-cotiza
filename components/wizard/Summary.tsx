"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  budgetLabel,
  categoryLabel,
  normalizeMexicoPhone,
  timingLabel,
  type LeadFormValues,
} from "@/lib/schema";

interface SummaryProps {
  data: LeadFormValues;
  submitting: boolean;
  onBack: () => void;
  onWhatsApp: () => void | Promise<void>;
}

export function Summary({ data, submitting, onBack, onWhatsApp }: SummaryProps) {
  const rows = [
    ["Categoría", categoryLabel(data.category)],
    ["Cantidad", String(data.quantity)],
    ["Presupuesto", budgetLabel(data.budget)],
    ["Plazo", timingLabel(data.timing)],
    ["Nombre", data.fullName],
    ["Empresa", data.company],
    ["Teléfono", normalizeMexicoPhone(data.phone)],
    ["Correo", data.email],
  ];

  if (data.otherDescription?.trim()) {
    rows.splice(2, 0, ["Detalle", data.otherDescription.trim()]);
  }

  return (
    <div>
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl">
        Revisa tu solicitud
      </h2>
      <p className="mt-2 text-[var(--color-text-muted)]">
        Confirma los datos y envíalos por WhatsApp a nuestro equipo.
      </p>

      <dl className="mt-6 divide-y divide-[var(--color-border)] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white">
        {rows.map(([label, value]) => (
          <div
            key={label}
            className="grid gap-1 px-4 py-3 sm:grid-cols-[140px_1fr] sm:gap-4"
          >
            <dt className="text-sm font-medium text-[var(--color-text-muted)]">
              {label}
            </dt>
            <dd className="text-[var(--color-text)]">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex flex-col gap-3">
        <Button
          type="button"
          variant="whatsapp"
          size="full"
          disabled={submitting}
          onClick={onWhatsApp}
        >
          <MessageCircle className="h-5 w-5" />
          Enviar por WhatsApp
        </Button>
        <Button type="button" variant="secondary" size="full" onClick={onBack}>
          Atrás
        </Button>
      </div>
    </div>
  );
}
