import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Please tell us your name.").max(200),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().max(50).optional().or(z.literal("")),
  subject: z.string().max(200).optional().or(z.literal("")),
  message: z.string().min(5, "Please tell us how we can help.").max(4000),
});

const DEST_EMAIL = "info@thmct.org.nz";

/** Public contact enquiries — forwarded straight to the Trust's inbox via FormSubmit. */
export async function POST(req: Request) {
  try {
    const data = schema.parse(await req.json());

    const payload = {
      _subject: `Website enquiry — ${data.subject || "General"}`,
      _template: "table",
      _captcha: "false",
      Name: data.name,
      Email: data.email,
      Phone: data.phone || "Not provided",
      Subject: data.subject || "General enquiry",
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
