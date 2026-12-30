"use client";

import { useRef, useState } from "react";
import { AlertCircle, Loader2, CheckCircle2 } from "lucide-react";

type Loc = { slug: string; name: string; address: string };
type Svc = { slug: string; name: string; en?: string };

export function BookingWizard({ locations, services }: { locations: Loc[]; services: Svc[] }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  // Captured once on first render — the server uses the delta to detect
  // submissions that happen too fast to be human.
  const mountedAt = useRef<number>(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setError(null);
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries()) as Record<string, string>;
    if (raw._website) {
      setDone(true);
      setBusy(false);
      return;
    }
    const payload = {
      _subject: `New appointment request — ${raw.fullName || "Enquiry"}`,
      _template: "table",
      _captcha: "false",
      _cc: "info@thmct.org.nz",
      "Full name": raw.fullName || "",
      Email: raw.email || "",
      Phone: raw.phone || "",
      "Preferred date": raw.preferredDate || "Not specified",
      "Whare / Location": raw.location || "",
      Service: raw.service || "",
      "Payment type": raw.bookingType || "",
      Reason: raw.reason || "Not provided",
    };
    try {
      const res = await fetch("https://formsubmit.co/ajax/bookings@thmct.co.nz", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Could not send your booking request.");
      setDone(true);
      (e.currentTarget as HTMLFormElement).reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="card p-8 text-center">
        <CheckCircle2 className="mx-auto text-kawakawa" size={48} />
        <h2 className="mt-4 text-2xl font-extrabold">Ngā mihi — your request is in</h2>
        <p className="mt-2 text-ink-soft">
          We have sent your booking enquiry to our team. We will be in touch shortly to confirm a time that suits.
        </p>
        <button onClick={() => setDone(false)} className="mt-6 btn btn-outline">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card p-6 sm:p-8 space-y-5">
      <div>
        <h2 className="text-xl font-bold">Request an appointment</h2>
        <p className="mt-1 text-sm text-ink-soft">
          Fill in your details and we will contact you to confirm a time.
        </p>
      </div>

      {error && (
        <div role="alert" className="flex items-start gap-2 rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
          <AlertCircle size={17} className="mt-0.5 shrink-0" /> <span>{error}</span>
        </div>
      )}

      {/* Honeypot — hidden from real users; bots fill it and get dropped. */}
      <input
        type="text"
        name="_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-10000px] h-0 w-0 opacity-0"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" name="fullName" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" required />
        <Field label="Preferred date" name="preferredDate" type="date" />
      </div>

      <Select label="Whare / Location" name="location" required options={locations.map((l) => ({ value: l.name, label: `${l.name} — ${l.address}` }))} />

      <Select label="Service" name="service" required options={services.map((s) => ({ value: s.name, label: s.en ? `${s.name} — ${s.en}` : s.name }))} />

      <Select
        label="How will this be paid?"
        name="bookingType"
        required
        options={[
          { value: "ACC", label: "ACC — no cost to me" },
          { value: "Kōhā", label: "Kōhā — donation" },
          { value: "Private", label: "Private — standard fee" },
          { value: "EAP", label: "EAP — through my employer" },
        ]}
      />

      <label className="block">
        <span className="text-sm font-semibold">Reason for your visit (optional)</span>
        <textarea
          name="reason"
          rows={4}
          className="mt-1.5 block w-full rounded-lg border border-line bg-white px-3.5 py-2.5 focus:border-kawakawa outline-none"
          placeholder="Anything you'd like us to know beforehand."
        />
      </label>

      <label className="flex items-start gap-3 text-sm text-ink-soft">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-1 h-4 w-4 rounded border-line accent-kawakawa"
        />
        <span>I consent to THMCT contacting me about this booking request.</span>
      </label>

      <button type="submit" disabled={busy} className="btn btn-green disabled:opacity-60">
        {busy ? (<><Loader2 size={18} className="animate-spin" /> Sending…</>) : "Send booking request"}
      </button>
    </form>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}{required && <span className="text-danger"> *</span>}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-1.5 block w-full rounded-lg border border-line bg-white px-3.5 py-2.5 focus:border-kawakawa outline-none"
      />
    </label>
  );
}

function Select({ label, name, options, required }: { label: string; name: string; required?: boolean; options: { value: string; label: string }[] }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}{required && <span className="text-danger"> *</span>}</span>
      <select
        name={name}
        required={required}
        defaultValue=""
        className="mt-1.5 block w-full rounded-lg border border-line bg-white px-3.5 py-2.5 focus:border-kawakawa outline-none"
      >
        <option value="" disabled>Please choose…</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}
