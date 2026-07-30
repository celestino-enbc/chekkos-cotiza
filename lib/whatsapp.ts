import {
  budgetLabel,
  categoryLabel,
  normalizeMexicoPhone,
  timingLabel,
  type LeadFormValues,
} from "@/lib/schema";

export function buildWhatsAppMessage(data: LeadFormValues): string {
  const category = categoryLabel(data.category);
  const lines = [
    `Hola, soy ${data.fullName} de ${data.company}.`,
    "",
    `Necesito ${data.quantity} ${category}.`,
  ];

  if (data.category === "otro" && data.otherDescription?.trim()) {
    lines.push(`Detalle: ${data.otherDescription.trim()}`);
  }

  lines.push(
    `Mi presupuesto aproximado es ${budgetLabel(data.budget)}.`,
    `Lo necesito ${timingLabel(data.timing)}.`,
    "",
    "Mis datos de contacto:",
    `📞 ${normalizeMexicoPhone(data.phone)}`,
    `✉️ ${data.email}`,
    "",
    "Solicitud generada desde cotiza.chekkosmx.com",
  );

  return lines.join("\n");
}

export function buildWhatsAppUrl(data: LeadFormValues): string {
  const number =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ||
    "5216648555275";
  const text = encodeURIComponent(buildWhatsAppMessage(data));
  return `https://wa.me/${number}?text=${text}`;
}
