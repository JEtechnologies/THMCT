"use client";

import { useRef, useState } from "react";
import { AlertCircle, Loader2, CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const mountedAt = useRef<number>(Date.now());

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries()) as Record<string, string>;
    if (raw._website) {
      setSent(true);
      setBusy(false);
      return;
    }
    const payload = {
      _subject: `Website enquiry — ${raw.subject || "General"}`,
      _template: "table",
      _captcha: "false",
      Name: raw.name || "",
      Email: raw.email || "",
      Phone: raw.phone || "Not provided",
      Subject: raw.subject || "General enquiry",
      Message: raw.message || "",
    };
    try {
      const res = await fetch("https://formsubmit.co/ajax/info@thmct.org.nz", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Unable to send your message.");
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to send your message.");
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div className="card p-8 text-center">
        <CheckCircle2 className="mx-auto text-kawakawa" size={44} />
        <h3 className="mt-4 text-2xl font-extrabold">Ngā mihi — your message is with us</h3>
        <p className="mt-2 text-ink-soft">
          We will be in touch soon. If your enquiry is urgent, please call us instead.
        </p>
        <button onClick={() => setSent(false)} className="mt-6 btn btn-outline">
          Send another message
        </button>
      </div>
    );
  }

  const field =
    "mt-1.5 block w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-ink focus:border-kawakawa outline-none";

  return (
    <form onSubmit={submit} className="card p-6 sm:p-8 space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold">Your name *</span>
          <input name="name" required className={field} />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Email *</span>
          <input name="email" type="email" required className={field} />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold">Phone</span>
          <input name="phone" type="tel" className={field} />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Subject</span>
          <input name="subject" className={field} placeholder="Booking, rongoā, wānanga…" />
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-semibold">How can we help? *</span>
        <textarea name="message" rows={5} required className={field} />
      </label>

      {error && (
        <div role="alert" className="flex items-start gap-2 rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
          <AlertCircle size={17} className="mt-0.5 shrink-0" /> <span>{error}</span>
        </div>
      )}

      {/* Honeypot — invisible to real users; bots fill it. */}
      <input
        type="text"
        name="_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-10000px] h-0 w-0 opacity-0"
      />

      <button type="submit" disabled={busy} className="btn btn-green w-full sm:w-auto disabled:opacity-60">
        {busy ? (<><Loader2 size={18} className="animate-spin" /> Sending…</>) : "Send message"}
      </button>
    </form>
  );
}
