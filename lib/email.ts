import { Resend } from "resend";
import {
  budgetLabel,
  categoryLabel,
  normalizeMexicoPhone,
  timingLabel,
  type LeadFormValues,
} from "@/lib/schema";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildLeadEmailHtml(
  data: LeadFormValues,
  meta: { timestamp: string; userAgent: string; ip: string },
): string {
  const rows: [string, string][] = [
    ["Nombre", data.fullName],
    ["Empresa", data.company],
    ["Teléfono", normalizeMexicoPhone(data.phone)],
    ["Correo", data.email],
    ["Categoría", categoryLabel(data.category)],
    ["Cantidad", String(data.quantity)],
    ["Presupuesto", budgetLabel(data.budget)],
    ["Plazo", timingLabel(data.timing)],
  ];

  if (data.otherDescription?.trim()) {
    rows.push(["Descripción", data.otherDescription.trim()]);
  }

  rows.push(
    ["Fecha", meta.timestamp],
    ["IP", meta.ip],
    ["User-Agent", meta.userAgent],
  );

  const tableRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e2e8f0;font-weight:600;background:#f5f7fa;">${escapeHtml(label)}</td><td style="padding:8px 12px;border:1px solid #e2e8f0;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  return `
    <div style="font-family:system-ui,sans-serif;color:#1a1f24;max-width:640px;">
      <h2 style="color:#1a365d;margin:0 0 16px;">Nuevo lead — Cotizador Chekkos</h2>
      <table style="border-collapse:collapse;width:100%;font-size:14px;">${tableRows}</table>
      <p style="margin-top:16px;color:#5c6670;font-size:12px;">Origen: cotiza.chekkosmx.com</p>
    </div>
  `;
}

export async function sendLeadEmail(
  data: LeadFormValues,
  meta: { timestamp: string; userAgent: string; ip: string },
): Promise<{ ok: true } | { ok: false; error: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.SALES_EMAIL || "ventas@chekkosmx.com";
  const from =
    process.env.RESEND_FROM_EMAIL || "Cotizador Chekkos <onboarding@resend.dev>";

  if (!apiKey) {
    console.warn("[email] RESEND_API_KEY missing — lead logged only");
    console.info("[email] lead", { to, data, meta });
    return { ok: true };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      subject: `Nuevo lead cotizador — ${data.fullName} (${data.company})`,
      html: buildLeadEmailHtml(data, meta),
      replyTo: data.email,
    });

    if (error) {
      return { ok: false, error: error.message };
    }

    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Error al enviar correo";
    return { ok: false, error: message };
  }
}
