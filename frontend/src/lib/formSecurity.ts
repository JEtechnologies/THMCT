/**
 * Shared hardening for the public POST forms (booking, contact, volunteer).
 *
 *   • rateLimit         — simple in-memory window per IP (per serverless
 *                         instance; good enough against casual abuse).
 *   • sameOrigin        — refuse cross-site POSTs by verifying Origin/Referer
 *                         match the request Host.
 *   • botCheck          — honeypot field (`_website`) + timing check (`_ts`)
 *                         to catch naive bots without ever showing a CAPTCHA.
 *   • sanitizeHeader    — strip CR/LF from values that feed email headers,
 *                         so a name like "Alice\nBcc: evil@…" cannot inject
 *                         additional headers at the forwarding service.
 */

type Bucket = { count: number; resetAt: number };

const BUCKETS = new Map<string, Bucket>();
const MAX_PER_WINDOW = 5;
const WINDOW_MS = 60 * 60 * 1000; // 1 hour

export function getClientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

export function rateLimit(ip: string): { ok: true } | { ok: false; retryAfterSec: number } {
  const now = Date.now();
  const b = BUCKETS.get(ip);
  if (!b || b.resetAt < now) {
    BUCKETS.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true };
  }
  if (b.count >= MAX_PER_WINDOW) {
    return { ok: false, retryAfterSec: Math.ceil((b.resetAt - now) / 1000) };
  }
  b.count++;
  return { ok: true };
}

export function sameOrigin(req: Request): boolean {
  const host = req.headers.get("host");
  if (!host) return false;
  const allowed = new Set([`https://${host}`, `http://${host}`]);
  const origin = req.headers.get("origin");
  if (origin && allowed.has(origin)) return true;
  const referer = req.headers.get("referer");
  if (referer) {
    try {
      return new URL(referer).host === host;
    } catch {
      /* fall through */
    }
  }
  return false;
}

/** Strip CR/LF and cap length to prevent email header injection. */
export function sanitizeHeader(s: string): string {
  return s.replace(/[\r\n]+/g, " ").slice(0, 200);
}

/**
 * Honeypot + timing. The form includes:
 *   • `_website` — a hidden input that real users leave blank. Bots fill it.
 *   • `_ts`      — client-side `Date.now()` captured when the form mounts.
 *                  A real person takes more than ~2s to complete a form;
 *                  a bot submits instantly.
 */
export function botCheck(body: Record<string, unknown>): { ok: boolean; reason?: string } {
  if (typeof body._website === "string" && body._website.trim() !== "") {
    return { ok: false, reason: "honeypot" };
  }
  const ts = typeof body._ts === "number" ? body._ts : Number(body._ts);
  if (Number.isFinite(ts)) {
    const age = Date.now() - ts;
    if (age < 2000) return { ok: false, reason: "too-fast" };
    if (age > 24 * 60 * 60 * 1000) return { ok: false, reason: "stale" };
  }
  return { ok: true };
}
