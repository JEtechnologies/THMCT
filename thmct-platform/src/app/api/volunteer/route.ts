import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  fullName: z.string().min(2).max(200),
  email: z.string().email(),
  phone: z.string().max(50).optional().or(z.literal("")),
  location: z.string().max(200).optional().or(z.literal("")),
  interests: z.string().max(2000).optional().or(z.literal("")),
  reason: z.string().max(2000).optional().or(z.literal("")),
  consent: z.union([z.literal("on"), z.literal("true"), z.boolean()]),
});

const DEST_EMAIL = "info@thmct.org.nz";

/** Public volunteer applications — forwarded straight to the Trust's inbox via FormSubmit. */
export async function POST(req: Request) {
  try {
    const data = schema.parse(await req.json());

    const payload = {
      _subject: `Volunteer application — ${data.fullName}`,
      _template: "table",
      _captcha: "false",
      "Full name": data.fullName,
      Email: data.email,
      Phone: data.phone || "Not provided",
      Location: data.location || "Not provided",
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
