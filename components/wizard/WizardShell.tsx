"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/wizard/ProgressBar";
import { Step1Category } from "@/components/wizard/Step1Category";
import { Step2Quantity } from "@/components/wizard/Step2Quantity";
import { Step3Budget } from "@/components/wizard/Step3Budget";
import { Step4Timing } from "@/components/wizard/Step4Timing";
import { Step5Contact } from "@/components/wizard/Step5Contact";
import { Summary } from "@/components/wizard/Summary";
import { SuccessScreen } from "@/components/wizard/SuccessScreen";
import { leadSchema, type LeadFormValues } from "@/lib/schema";
import type {
  BudgetRange,
  CategoryId,
  TimingId,
  WizardStep,
} from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type Draft = Partial<LeadFormValues> & {
  quantity: number;
  privacyAccepted: boolean;
};

const initialDraft: Draft = {
  quantity: 1,
  otherDescription: "",
  fullName: "",
  company: "",
  phone: "",
  email: "",
  privacyAccepted: false,
};

export function WizardShell() {
  const [step, setStep] = useState<WizardStep>(1);
  const [direction, setDirection] = useState(1);
  const [draft, setDraft] = useState<Draft>(initialDraft);
  const [contactErrors, setContactErrors] = useState<
    Partial<Record<"fullName" | "company" | "phone" | "email" | "privacyAccepted", string>>
  >({});
  const [submitting, setSubmitting] = useState(false);

  const canNext = useMemo(() => {
    if (step === 1) return Boolean(draft.category);
    if (step === 2) return draft.quantity >= 1 && draft.quantity <= 9999;
    if (step === 3) return Boolean(draft.budget);
    if (step === 4) return Boolean(draft.timing);
    if (step === 5) {
      const parsed = leadSchema.safeParse({
        ...draft,
        category: draft.category ?? "lectores",
        budget: draft.budget ?? "lt_20k",
        timing: draft.timing ?? "cotizando",
        privacyAccepted: draft.privacyAccepted,
      });
      return parsed.success;
    }
    return false;
  }, [draft, step]);

  const go = (next: WizardStep, dir: number) => {
    setDirection(dir);
    setStep(next);
  };

  const validateContact = (): boolean => {
    const result = leadSchema.safeParse({
      category: draft.category,
      quantity: draft.quantity,
      otherDescription: draft.otherDescription,
      budget: draft.budget,
      timing: draft.timing,
      fullName: draft.fullName,
      company: draft.company,
      phone: draft.phone,
      email: draft.email,
      privacyAccepted: draft.privacyAccepted,
    });

    if (result.success) {
      setContactErrors({});
      return true;
    }

    const nextErrors: typeof contactErrors = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0];
      if (
        key === "fullName" ||
        key === "company" ||
        key === "phone" ||
        key === "email" ||
        key === "privacyAccepted"
      ) {
        nextErrors[key] = issue.message;
      }
    }
    setContactErrors(nextErrors);
    return false;
  };

  const handleNext = () => {
    if (step === 5) {
      if (!validateContact()) return;
      go("summary", 1);
      return;
    }
    if (typeof step === "number" && step < 5 && canNext) {
      go((step + 1) as WizardStep, 1);
    }
  };

  const handleBack = () => {
    if (step === "summary") {
      go(5, -1);
      return;
    }
    if (typeof step === "number" && step > 1) {
      go((step - 1) as WizardStep, -1);
    }
  };

  const parsedLead = (): LeadFormValues | null => {
    const result = leadSchema.safeParse(draft);
    return result.success ? result.data : null;
  };

  const handleWhatsApp = async () => {
    const data = parsedLead();
    if (!data) return;

    setSubmitting(true);
    const url = buildWhatsAppUrl(data);

    // Notify sales (email + OpenWA) without blocking the customer WhatsApp handoff
    try {
      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch {
      /* silent — still open WhatsApp for the lead */
    }

    window.open(url, "_blank", "noopener,noreferrer");
    go("success", 1);
    setSubmitting(false);
  };

  const reset = () => {
    setDraft(initialDraft);
    setContactErrors({});
    go(1, -1);
  };

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -40 : 40, opacity: 0 }),
  };

  return (
    <div className="mx-auto w-full max-w-xl">
      <header className="mb-6 flex items-center justify-between">
        <Logo priority />
        <a
          href="https://chekkosmx.com"
          className="text-sm font-medium text-[var(--color-primary)] hover:underline"
        >
          chekkosmx.com
        </a>
      </header>

      {typeof step === "number" && <ProgressBar step={step} />}

      <div className="overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-5 shadow-[var(--shadow-md)] sm:p-8">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={String(step)}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {step === 1 && (
              <Step1Category
                value={draft.category}
                onChange={(category: CategoryId) =>
                  setDraft((d) => ({ ...d, category }))
                }
              />
            )}
            {step === 2 && (
              <Step2Quantity
                quantity={draft.quantity}
                category={draft.category}
                otherDescription={draft.otherDescription}
                onQuantityChange={(quantity) =>
                  setDraft((d) => ({ ...d, quantity }))
                }
                onDescriptionChange={(otherDescription) =>
                  setDraft((d) => ({ ...d, otherDescription }))
                }
              />
            )}
            {step === 3 && (
              <Step3Budget
                value={draft.budget}
                onChange={(budget: BudgetRange) =>
                  setDraft((d) => ({ ...d, budget }))
                }
              />
            )}
            {step === 4 && (
              <Step4Timing
                value={draft.timing}
                onChange={(timing: TimingId) =>
                  setDraft((d) => ({ ...d, timing }))
                }
              />
            )}
            {step === 5 && (
              <Step5Contact
                values={{
                  fullName: draft.fullName ?? "",
                  company: draft.company ?? "",
                  phone: draft.phone ?? "",
                  email: draft.email ?? "",
                  privacyAccepted: draft.privacyAccepted,
                }}
                errors={contactErrors}
                onChange={(key, value) =>
                  setDraft((d) => ({ ...d, [key]: value }))
                }
              />
            )}
            {step === "summary" && parsedLead() && (
              <Summary
                data={parsedLead()!}
                submitting={submitting}
                onBack={handleBack}
                onWhatsApp={handleWhatsApp}
              />
            )}
            {step === "success" && <SuccessScreen onReset={reset} />}
          </motion.div>
        </AnimatePresence>

        {typeof step === "number" && (
          <div className="mt-8 flex gap-3">
            {step > 1 && (
              <Button type="button" variant="secondary" onClick={handleBack}>
                Atrás
              </Button>
            )}
            <Button
              type="button"
              className="flex-1"
              disabled={!canNext}
              onClick={handleNext}
            >
              {step === 5 ? "Revisar" : "Siguiente"}
            </Button>
          </div>
        )}
      </div>

      <p className="mt-6 text-center text-xs text-[var(--color-text-muted)]">
        Zebra · Honeywell · TSC Printronix · AirTrack
      </p>
    </div>
  );
}
