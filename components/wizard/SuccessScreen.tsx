"use client";

import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";

interface SuccessScreenProps {
  onReset: () => void;
}

export function SuccessScreen({ onReset }: SuccessScreenProps) {
  return (
    <div className="flex flex-col items-center py-6 text-center">
      <Logo className="mb-8" />
      <span className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
        <CheckCircle2 className="h-9 w-9" />
      </span>
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl">
        ¡Listo!
      </h2>
      <p className="mt-3 max-w-md text-[var(--color-text-muted)]">
        Nuestro equipo te contactará pronto. Si se abrió WhatsApp, envía el
        mensaje para acelerar tu cotización.
      </p>
      <Button type="button" className="mt-8" onClick={onReset}>
        Nueva cotización
      </Button>
    </div>
  );
}
