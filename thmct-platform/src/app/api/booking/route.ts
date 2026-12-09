import { NextResponse } from "next/server";
import { z } from "zod";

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
});

const DEST_EMAIL = "bookings@thmct.co.nz";

/**
 * Public booking enquiry — forwards directly to the Trust's inbox via
 * FormSubmit (no API keys required). The destination address is confirmed
 * once (via the activation email FormSubmit sends on first use) and
 * every submission after that goes straight to info@thmct.org.nz.
 */
export async function POST(req: Request) {
  try {
    const data = schema.parse(await req.json());

    const payload = {
      _subject: `New appointment request — ${data.fullName}`,
      _template: "table",
      _captcha: "false",
      _cc: "info@thmct.org.nz",
      "Full name": data.fullName,
      Email: data.email,
      Phone: data.phone,
      "Preferred date": data.preferredDate || "Not specified",
      "Whare / Location": data.location,
      Service: data.service,
      "Payment type": data.bookingType,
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
