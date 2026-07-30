import { NextResponse } from "next/server";
import { sendLeadEmail } from "@/lib/email";
import { rateLimit } from "@/lib/rate-limit";
import { leadSchema } from "@/lib/schema";

export const runtime = "nodejs";

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  const limited = rateLimit(`lead:${ip}`);

  if (!limited.ok) {
    return NextResponse.json(
      { ok: false, error: "Demasiadas solicitudes. Intenta en un minuto." },
      {
        status: 429,
        headers: { "Retry-After": String(limited.retryAfterSec) },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "JSON inválido" },
      { status: 400 },
    );
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || "Datos inválidos",
      },
      { status: 400 },
    );
  }

  const result = await sendLeadEmail(parsed.data, {
    timestamp: new Date().toISOString(),
    userAgent: request.headers.get("user-agent") || "unknown",
    ip,
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
