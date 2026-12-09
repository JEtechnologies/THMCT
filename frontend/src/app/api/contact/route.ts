import { NextResponse } from "next/server";
import { z } from "zod";
import { botCheck, getClientIp, rateLimit, sameOrigin, sanitizeHeader } from "@/lib/formSecurity";

const schema = z.object({
  name: z.string().min(2, "Please tell us your name.").max(200),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().max(50).optional().or(z.literal("")),
  subject: z.string().max(200).optional().or(z.literal("")),
  message: z.string().min(5, "Please tell us how we can help.").max(4000),
  _website: z.string().max(200).optional(),
  _ts: z.coerce.number().optional(),
});

const DEST_EMAIL = "info@thmct.org.nz";

/** Public contact enquiries — forwarded straight to the Trust's inbox via FormSubmit. */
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

    const safeSubject = data.subject ? sanitizeHeader(data.subject) : "General";
    const payload = {
      _subject: `Website enquiry — ${safeSubject}`,
      _template: "table",
      _captcha: "false",
      Name: sanitizeHeader(data.name),
      Email: sanitizeHeader(data.email),
      Phone: data.phone ? sanitizeHeader(data.phone) : "Not provided",
      Subject: data.subject ? safeSubject : "General enquiry",
      Message: data.message,
    };

    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(DEST_EMAIL)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.error("[contact] forward failed", res.status, text);
      return NextResponse.json(
        { ok: false, error: "Could not send your message right now. Please call us or try again shortly." },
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
    console.error("[contact]", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong sending your message. Please try again, or call us." },
      { status: 500 }
    );
  }
}
