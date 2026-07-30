import type { LeadFormValues } from "@/lib/schema";
import { buildWhatsAppMessage } from "@/lib/whatsapp";

/**
 * OpenWA REST client — https://docs.open-wa.org/
 * POST /api/sessions/:sessionId/messages/send-text
 * Header: X-API-Key
 * Body: { chatId: "521XXXXXXXXXX@c.us", text: "..." }
 */
export async function sendLeadViaOpenWA(
  data: LeadFormValues,
): Promise<{ ok: true; messageId?: string } | { ok: false; error: string }> {
  const baseUrl = process.env.OPENWA_BASE_URL?.replace(/\/$/, "");
  const apiKey = process.env.OPENWA_API_KEY;
  const sessionId = process.env.OPENWA_SESSION_ID || "default";
  const chatId =
    process.env.OPENWA_SALES_CHAT_ID ||
    `${(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5216648555275").replace(/\D/g, "")}@c.us`;

  if (!baseUrl || !apiKey) {
    console.warn("[openwa] OPENWA_BASE_URL / OPENWA_API_KEY missing — skip send");
    return { ok: false, error: "OpenWA no configurado" };
  }

  const text = buildWhatsAppMessage(data);

  try {
    const res = await fetch(
      `${baseUrl}/api/sessions/${encodeURIComponent(sessionId)}/messages/send-text`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": apiKey,
        },
        body: JSON.stringify({ chatId, text }),
      },
    );

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      return {
        ok: false,
        error: `OpenWA ${res.status}: ${body.slice(0, 200) || res.statusText}`,
      };
    }

    const json = (await res.json().catch(() => ({}))) as {
      messageId?: string;
    };

    return { ok: true, messageId: json.messageId };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Error OpenWA";
    return { ok: false, error: message };
  }
}
