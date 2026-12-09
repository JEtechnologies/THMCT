import { NextResponse } from "next/server";
import { z } from "zod";
import { botCheck, getClientIp, rateLimit, sameOrigin, sanitizeHeader } from "@/lib/formSecurity";

const schema = z.object({
  fullName: z.string().min(2).max(200),
  email: z.string().email(),
  phone: z.string().max(50).optional().or(z.literal("")),
  location: z.string().max(200).optional().or(z.literal("")),
  interests: z.string().max(2000).optional().or(z.literal("")),
  reason: z.string().max(2000).optional().or(z.literal("")),
  consent: z.union([z.literal("on"), z.literal("true"), z.boolean()]),
  _website: z.string().max(200).optional(),
  _ts: z.coerce.number().optional(),
});

const DEST_EMAIL = "info@thmct.org.nz";

/** Public volunteer applications — forwarded straight to the Trust's inbox via FormSubmit. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) {
    return NextResponse.json({ ok: false, error: "Forbidden." }, { status: 403 });
  }
  const ip = getClientIp(req);
  const rl = rateLimit(ip);
  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, error: "You have sent too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  try {
    const raw = await req.json();
    const bot = botCheck(raw);
    if (!bot.ok) {
      return NextResponse.json({ ok: true });
    }
    const data = schema.parse(raw);

    const safeName = sanitizeHeader(data.fullName);
    const payload = {
      _subject: `Volunteer application — ${safeName}`,
      _template: "table",
      _captcha: "false",
      "Full name": safeName,
      Email: sanitizeHeader(data.email),
      Phone: data.phone ? sanitizeHeader(data.phone) : "Not provided",
      Location: data.location ? sanitizeHeader(data.location) : "Not provided",
      Interests: data.interests || "Not provided",
      Reason: data.reason || "Not provided",
    };

    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(DEST_EMAIL)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.error("[volunteer] forward failed", res.status, text);
      return NextResponse.json(
        { ok: false, error: "Could not send your application right now. Please try again shortly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { ok: false, error: err.issues[0]?.message ?? "Please check the form fields." },
        { status: 400 }
      );
    }
    console.error("[volunteer]", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
