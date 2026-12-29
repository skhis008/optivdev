import type { NextRequest } from "next/server";
import { isIP } from "node:net";

interface Bucket {
  count: number;
  reset: number;
}

const buckets = new Map<string, Bucket>();

export interface RateLimitResult {
  ok: boolean;
  remaining: number;
  retryAfter: number;
}

/**
 * Fixed-window in-memory rate limiter.
 * Note: per server instance only. On Vercel, pair this with Vercel Firewall
 * or a shared store (e.g. Upstash Redis) for strong protection.
 */
export function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
): RateLimitResult {
  const now = Date.now();

  if (buckets.size > 5000) {
    for (const [k, v] of buckets) {
      if (v.reset < now) buckets.delete(k);
    }
  }

  const entry = buckets.get(key);
  if (!entry || entry.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return { ok: true, remaining: limit - 1, retryAfter: 0 };
  }

  entry.count += 1;
  if (entry.count > limit) {
    return {
      ok: false,
      remaining: 0,
      retryAfter: Math.max(1, Math.ceil((entry.reset - now) / 1000)),
    };
  }

  return { ok: true, remaining: limit - entry.count, retryAfter: 0 };
}

function firstValidIp(header: string | null): string | null {
  if (!header) return null;
  for (const part of header.split(",")) {
    const ip = part.trim();
    if (isIP(ip) !== 0) return ip;
  }
  return null;
}

export function getClientIp(req: NextRequest): string {
  return (
    firstValidIp(req.headers.get("x-vercel-forwarded-for")) ??
    firstValidIp(req.headers.get("x-real-ip")) ??
    firstValidIp(req.headers.get("x-forwarded-for")) ??
    "unknown"
  );
}

function normalizeHost(value: string): string {
  return value.toLowerCase().replace(/^www\./, "");
}

/**
 * Basic CSRF guard: reject cross-site browser requests.
 * Requests without Origin (e.g. server-to-server) are allowed, but still
 * pass through validation and rate limiting.
 */
export function isSameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");

  if (origin) {
    try {
      return normalizeHost(new URL(origin).host) === normalizeHost(host ?? "");
    } catch {
      return false;
    }
  }

  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") return false;

  return true;
}

export function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (char) =>
      (
        {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        } as Record<string, string>
      )[char]!,
  );
}

export function cleanText(value: string, max: number): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, max);
}

export function cleanHeaderText(value: string, max: number): string {
  return cleanText(value, max)
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export type JsonBodyResult =
  | { ok: true; data: unknown }
  | { ok: false; error: "payload_too_large" | "invalid_json" };

export async function readJsonBody(
  req: NextRequest,
  maxBytes: number,
): Promise<JsonBodyResult> {
  const header = req.headers.get("content-length");
  if (header) {
    const length = Number(header);
    if (Number.isFinite(length) && length > maxBytes) {
      return { ok: false, error: "payload_too_large" };
    }
  }

  if (!req.body) return { ok: false, error: "invalid_json" };

  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel().catch(() => undefined);
        return { ok: false, error: "payload_too_large" };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, error: "invalid_json" };
  }

  try {
    const body = Buffer.concat(
      chunks.map((chunk) => Buffer.from(chunk)),
    ).toString("utf8");
    return { ok: true, data: JSON.parse(body) as unknown };
  } catch {
    return { ok: false, error: "invalid_json" };
  }
}
