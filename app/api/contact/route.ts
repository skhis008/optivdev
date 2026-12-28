import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import {
  cleanText,
  escapeHtml,
  getClientIp,
  isSameOrigin,
  rateLimit,
  tooLarge,
} from "@/lib/security";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z
    .string()
    .trim()
    .max(180)
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "invalid_email"),
  phone: z.string().trim().max(40).optional().default(""),
  service: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().min(1).max(2000),
  website: z.string().max(500).optional().default(""),
  lang: z.enum(["id", "en"]).optional().default("id"),
});

function json(
  data: Record<string, unknown>,
  status = 200,
  headers: Record<string, string> = {},
) {
  return NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) {
    return json({ ok: false, error: "forbidden" }, 403);
  }

  if (tooLarge(req, 12_000)) {
    return json({ ok: false, error: "payload_too_large" }, 413);
  }

  const ip = getClientIp(req);
  const limit = rateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return json(
      { ok: false, error: "rate_limited", retryAfter: limit.retryAfter },
      429,
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return json({ ok: false, error: "invalid_json" }, 400);
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return json({ ok: false, error: "invalid_input" }, 400);
  }

  const data = parsed.data;

  // Honeypot: bots fill hidden fields. Pretend success, do nothing.
  if (data.website && data.website.length > 0) {
    return json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from =
    process.env.CONTACT_FROM_EMAIL ??
    "Klinik IT Udinus <onboarding@resend.dev>";

  if (!apiKey || !to) {
    return json({ ok: false, fallback: true });
  }

  const safe = {
    name: escapeHtml(cleanText(data.name, 120)),
    email: escapeHtml(cleanText(data.email, 180)),
    phone: escapeHtml(cleanText(data.phone, 40)),
    service: escapeHtml(cleanText(data.service, 120)),
    message: escapeHtml(cleanText(data.message, 2000)).replace(/\n/g, "<br>"),
  };

  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#0C2B30">
      <h2 style="margin:0 0 12px;color:#0E7490">Pesan baru dari situs Klinik IT Udinus</h2>
      <table style="border-collapse:collapse">
        <tr><td style="padding:4px 12px 4px 0;font-weight:bold">Nama</td><td>${safe.name}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;font-weight:bold">Email</td><td>${safe.email}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;font-weight:bold">WhatsApp</td><td>${safe.phone || "-"}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;font-weight:bold">Layanan</td><td>${safe.service || "-"}</td></tr>
      </table>
      <p style="margin:16px 0 4px;font-weight:bold">Pesan</p>
      <p style="margin:0;white-space:normal">${safe.message}</p>
    </div>
  `;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      subject: `[Klinik IT Udinus] Pesan baru dari ${cleanText(data.name, 120)}`,
      replyTo: data.email,
      html,
    });

    if (error) {
      console.error("contact:resend_error", error.name);
      return json({ ok: false, error: "send_failed" }, 502);
    }

    return json({ ok: true });
  } catch (error) {
    console.error(
      "contact:unexpected",
      error instanceof Error ? error.message : "unknown",
    );
    return json({ ok: false, error: "send_failed" }, 502);
  }
}
