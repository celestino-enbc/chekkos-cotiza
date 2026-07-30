import { z } from "zod";

export const CATEGORIES = [
  { id: "lectores", label: "Lectores", description: "Códigos de barras y QR" },
  { id: "impresoras", label: "Impresoras", description: "Etiquetas e industriales" },
  { id: "rfid", label: "RFID", description: "Lectores, tags y antenas" },
  { id: "redes", label: "Redes", description: "Conectividad industrial" },
  { id: "computadoras", label: "Computadoras", description: "Móviles y rugged" },
  { id: "otro", label: "Otro", description: "Cuéntanos qué necesitas" },
] as const;

export const BUDGETS = [
  { id: "lt_20k", label: "Menos de $20,000 MXN" },
  { id: "20k_50k", label: "$20,000 – $50,000 MXN" },
  { id: "50k_100k", label: "$50,000 – $100,000 MXN" },
  { id: "gt_100k", label: "Más de $100,000 MXN" },
] as const;

export const TIMINGS = [
  { id: "urgente", label: "Urgente", description: "Lo necesito lo antes posible" },
  { id: "30_dias", label: "30 días", description: "En el próximo mes" },
  { id: "60_dias", label: "60 días", description: "En los próximos dos meses" },
  { id: "cotizando", label: "Solo estoy cotizando", description: "Aún no tengo fecha" },
] as const;

const categoryIds = CATEGORIES.map((c) => c.id) as unknown as [
  (typeof CATEGORIES)[number]["id"],
  ...(typeof CATEGORIES)[number]["id"][],
];

const budgetIds = BUDGETS.map((b) => b.id) as unknown as [
  (typeof BUDGETS)[number]["id"],
  ...(typeof BUDGETS)[number]["id"][],
];

const timingIds = TIMINGS.map((t) => t.id) as unknown as [
  (typeof TIMINGS)[number]["id"],
  ...(typeof TIMINGS)[number]["id"][],
];

/** Mexico phone: 10 digits, optional +52 / 52 / 521 prefix */
export function normalizeMexicoPhone(input: string): string {
  const digits = input.replace(/\D/g, "");
  if (digits.length === 10) return digits;
  if (digits.length === 12 && digits.startsWith("52")) return digits.slice(2);
  if (digits.length === 13 && digits.startsWith("521")) return digits.slice(3);
  return digits;
}

export const leadSchema = z
  .object({
    category: z.enum(categoryIds),
    quantity: z.coerce.number().int().min(1).max(9999),
    otherDescription: z.string().max(1000).optional().or(z.literal("")),
    budget: z.enum(budgetIds),
    timing: z.enum(timingIds),
    fullName: z.string().trim().min(3, "Ingresa tu nombre completo"),
    company: z.string().trim().min(2, "Ingresa el nombre de tu empresa"),
    phone: z
      .string()
      .trim()
      .min(1, "Ingresa tu teléfono")
      .refine((v) => {
        const n = normalizeMexicoPhone(v);
        return n.length === 10;
      }, "Teléfono inválido (10 dígitos de México)"),
    email: z.string().trim().email("Correo electrónico inválido"),
    privacyAccepted: z
      .boolean()
      .refine((v) => v === true, {
        message: "Debes aceptar el aviso de privacidad",
      }),
  });

export type LeadFormValues = z.infer<typeof leadSchema>;

export function categoryLabel(id: string): string {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function budgetLabel(id: string): string {
  return BUDGETS.find((b) => b.id === id)?.label ?? id;
}

export function timingLabel(id: string): string {
  return TIMINGS.find((t) => t.id === id)?.label ?? id;
}
