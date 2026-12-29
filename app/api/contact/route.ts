import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import {
  cleanHeaderText,
  cleanText,
  escapeHtml,
  getClientIp,
  isSameOrigin,
  rateLimit,
  readJsonBody,
} from "@/lib/security";

export const runtime = "nodejs";

const emailPattern =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z
    .string()
    .trim()
    .max(180)
    .regex(emailPattern, "invalid_email"),
  phone: z.string().trim().max(40).optional().default(""),
  service: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().min(1).max(2000),
  website: z.string().max(500).optional().default(""),
  lang: z.enum(["id", "en"]).optional().default("id"),
});

function parseSender(value: string) {
  const trimmed = value.trim();
  const match = trimmed.match(/^(.*?)\s*<([^>\s]+)>$/);
  if (match) {
    return { name: match[1].trim() || "Optivdev", email: match[2].trim() };
  }
  return { name: "Optivdev", email: trimmed };
}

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

  const ip = getClientIp(req);
  const limit = rateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return json(
      { ok: false, error: "rate_limited", retryAfter: limit.retryAfter },
      429,
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  const body = await readJsonBody(req, 12_000);
  if (!body.ok) {
    return json(
      { ok: false, error: body.error },
      body.error === "payload_too_large" ? 413 : 400,
    );
  }

  const parsed = schema.safeParse(body.data);
  if (!parsed.success) {
    return json({ ok: false, error: "invalid_input" }, 400);
  }

  const data = parsed.data;

  // Honeypot: bots fill hidden fields. Pretend success, do nothing.
  if (data.website && data.website.length > 0) {
    return json({ ok: true });
  }

  const apiKey =
    process.env.BREVO_API_KEY ?? process.env.RESEND_API_KEY;
  const toRaw = process.env.CONTACT_TO_EMAIL;
  const fromRaw =
    process.env.CONTACT_FROM_EMAIL ??
    "Optivdev <noreply@optivdev.web.id>";

  if (!apiKey || !toRaw) {
    return json({ ok: false, fallback: true });
  }

  const to = toRaw
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean)
    .map((email) => ({ email }));
  if (to.length === 0) {
    return json({ ok: false, fallback: true });
  }
  const sender = parseSender(fromRaw);

  const name = cleanHeaderText(data.name, 120);
  const email = cleanHeaderText(data.email, 180);
  const phone = cleanHeaderText(data.phone, 40);
  const service = cleanHeaderText(data.service, 120);
  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    phone: escapeHtml(phone),
    service: escapeHtml(service),
    message: escapeHtml(
      cleanText(data.message, 2000).replace(/\r\n?/g, "\n"),
    ).replace(/\n/g, "<br>"),
  };

  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#0C2B30">
      <h2 style="margin:0 0 12px;color:#0E7490">Pesan baru dari situs Optivdev</h2>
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
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        sender,
        to,
        subject: `[Optivdev] Pesan baru dari ${name}`,
        htmlContent: html,
        replyTo: { email, name },
      }),
    });

    if (!response.ok) {
      console.error("contact:brevo_error", response.status);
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
