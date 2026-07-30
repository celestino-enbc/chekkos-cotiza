"use client";

import type { HTMLAttributes } from "react";
import Link from "next/link";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ContactFields {
  fullName: string;
  company: string;
  phone: string;
  email: string;
  privacyAccepted: boolean;
}

interface Step5ContactProps {
  values: ContactFields;
  errors: Partial<Record<keyof ContactFields, string>>;
  onChange: <K extends keyof ContactFields>(key: K, value: ContactFields[K]) => void;
}

export function Step5Contact({ values, errors, onChange }: Step5ContactProps) {
  return (
    <div>
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl">
        Datos de contacto
      </h2>
      <p className="mt-2 text-[var(--color-text-muted)]">
        Para enviarte la cotización y dar seguimiento por WhatsApp.
      </p>

      <div className="mt-6 space-y-4">
        <Field
          id="fullName"
          label="Nombre completo"
          value={values.fullName}
          error={errors.fullName}
          onChange={(v) => onChange("fullName", v)}
          autoComplete="name"
        />
        <Field
          id="company"
          label="Empresa"
          value={values.company}
          error={errors.company}
          onChange={(v) => onChange("company", v)}
          autoComplete="organization"
        />
        <Field
          id="phone"
          label="Teléfono"
          value={values.phone}
          error={errors.phone}
          onChange={(v) => onChange("phone", v)}
          autoComplete="tel"
          inputMode="tel"
          placeholder="10 dígitos o +52..."
        />
        <Field
          id="email"
          label="Correo electrónico"
          type="email"
          value={values.email}
          error={errors.email}
          onChange={(v) => onChange("email", v)}
          autoComplete="email"
        />

        <div className="flex items-start gap-3 rounded-2xl border border-[var(--color-border)] bg-white p-4">
          <Checkbox
            id="privacy"
            checked={values.privacyAccepted}
            onCheckedChange={(checked) =>
              onChange("privacyAccepted", checked === true)
            }
          />
          <div className="space-y-1">
            <Label htmlFor="privacy" className="cursor-pointer leading-snug">
              Acepto el{" "}
              <Link
                href="/aviso-de-privacidad"
                target="_blank"
                className="text-[var(--color-primary)] underline underline-offset-2"
              >
                aviso de privacidad
              </Link>{" "}
              (LFPDPPP)
            </Label>
            {errors.privacyAccepted && (
              <p className="text-sm text-[var(--color-accent)]">
                {errors.privacyAccepted}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
  inputMode,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  placeholder?: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
      />
      {error && <p className="text-sm text-[var(--color-accent)]">{error}</p>}
    </div>
  );
}
