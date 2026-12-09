import { NextResponse } from "next/server";
import { z } from "zod";
import { botCheck, getClientIp, rateLimit, sameOrigin, sanitizeHeader } from "@/lib/formSecurity";

const schema = z.object({
  fullName: z.string().min(2, "Please tell us your name.").max(200),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(5, "Please give us a phone number.").max(50),
  preferredDate: z.string().max(50).optional().or(z.literal("")),
  location: z.string().min(1, "Please choose a whare.").max(200),
  service: z.string().min(1, "Please choose a service.").max(200),
  bookingType: z.string().min(1).max(60),
  reason: z.string().max(4000).optional().or(z.literal("")),
  consent: z.union([z.literal("on"), z.literal("true"), z.boolean()]),
  // Anti-bot — invisible to real users.
  _website: z.string().max(200).optional(),
  _ts: z.coerce.number().optional(),
});

const DEST_EMAIL = "bookings@thmct.co.nz";

/**
 * Public booking enquiry — forwards directly to the Trust's inbox via
 * FormSubmit (no API keys required). The destination address is confirmed
 * once (via the activation email FormSubmit sends on first use) and
 * every submission after that goes straight to info@thmct.org.nz.
 */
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
      // Pretend success so bots don't learn anything; just drop the submission.
      return NextResponse.json({ ok: true });
    }
    const data = schema.parse(raw);

    const safeName = sanitizeHeader(data.fullName);
    const payload = {
      _subject: `New appointment request — ${safeName}`,
      _template: "table",
      _captcha: "false",
      _cc: "info@thmct.org.nz",
      "Full name": safeName,
      Email: sanitizeHeader(data.email),
      Phone: sanitizeHeader(data.phone),
      "Preferred date": data.preferredDate || "Not specified",
      "Whare / Location": sanitizeHeader(data.location),
      Service: sanitizeHeader(data.service),
      "Payment type": sanitizeHeader(data.bookingType),
      Reason: data.reason || "Not provided",
    };

    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(DEST_EMAIL)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.error("[booking] forward failed", res.status, text);
      return NextResponse.json(
        { ok: false, error: "Could not send your booking right now. Please call us or try again shortly." },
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
    console.error("[booking]", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong sending your booking. Please try again." },
      { status: 500 }
    );
  }
}
