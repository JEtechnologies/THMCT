"use client";

import { useRef, useState } from "react";
import { CheckCircle2, UserCheck } from "lucide-react";

export type VolunteerDefaults = {
  fullName: string;
  email: string;
  phone: string;
};

type Props = {
  defaults: VolunteerDefaults | null;
  signedInAs: { name: string; email: string } | null;
};

type State = { status: "idle" | "submitting" | "success" | "error"; msg?: string };

export function VolunteerForm({ defaults, signedInAs }: Props) {
  const [state, setState] = useState<State>({ status: "idle" });
  const mountedAt = useRef<number>(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ status: "submitting" });
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries()) as Record<string, string>;
    if (raw._website) {
      setState({ status: "success" });
      return;
    }
    const payload = {
      _subject: `Volunteer application — ${raw.fullName || "Applicant"}`,
      _template: "table",
      _captcha: "false",
      "Full name": raw.fullName || "",
      Email: raw.email || "",
      Phone: raw.phone || "Not provided",
      Location: raw.location || "Not provided",
      Interests: raw.interests || "Not provided",
      Reason: raw.reason || "Not provided",
    };
    try {
      const res = await fetch("https://formsubmit.co/ajax/info@thmct.org.nz", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Something went wrong");
      setState({ status: "success" });
      (e.currentTarget as HTMLFormElement).reset();
    } catch (err) {
      setState({ status: "error", msg: err instanceof Error ? err.message : "Please try again." });
    }
  }

  if (state.status === "success") {
    return (
      <div className="card p-8 text-center">
        <CheckCircle2 className="mx-auto text-kawakawa" size={48} />
        <h2 className="mt-4 text-2xl font-extrabold">Ngā mihi nui!</h2>
        <p className="mt-2 text-ink-soft">Thank you for applying. We will be in touch soon with next steps.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card p-8 space-y-5">
      {signedInAs && (
        <div className="flex items-start gap-3 rounded-lg border border-line bg-sand/40 px-4 py-3 text-sm">
          <UserCheck size={18} className="mt-0.5 text-kawakawa shrink-0" />
          <div>
            <p className="font-semibold text-ink">Applying as {signedInAs.name}</p>
            <p className="text-ink-soft">{signedInAs.email} — your name, email and phone have been pre-filled from your account. If someone else is applying, please sign out first.</p>
          </div>
        </div>
      )}
      <FieldRow label="Full name *" name="fullName" required defaultValue={defaults?.fullName} />
      <div className="grid gap-4 sm:grid-cols-2">
        <FieldRow label="Email *" name="email" type="email" required defaultValue={defaults?.email} />
        <FieldRow label="Phone" name="phone" type="tel" defaultValue={defaults?.phone} />
      </div>
      <FieldRow label="Location (Region / Iwi affiliation — optional)" name="location" />
      <FieldRow label="Interests & skills (e.g. rongoā, event support)" name="interests" as="textarea" rows={3} />
      <FieldRow label="Reason for applying" name="reason" as="textarea" rows={3} />
      <label className="flex items-start gap-3 text-sm text-ink-soft">
        <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 rounded border-line accent-kawakawa" />
        <span>I agree to receive updates and communications from THMCT.</span>
      </label>
      {state.status === "error" && (
        <p className="text-sm text-danger">{state.msg}</p>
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
      <button
        type="submit"
        disabled={state.status === "submitting"}
        className="btn btn-green w-full disabled:opacity-60"
      >
        {state.status === "submitting" ? "Submitting…" : "Submit volunteer application"}
      </button>
    </form>
  );
}

function FieldRow({
  label, name, type = "text", required, as, rows, defaultValue,
}: { label: string; name: string; type?: string; required?: boolean; as?: "textarea"; rows?: number; defaultValue?: string }) {
  const cls = "mt-1.5 block w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-ink placeholder-ink-soft focus:border-kawakawa outline-none";
  return (
    <label className="block">
      <span className="text-sm font-semibold text-ink">{label}</span>
      {as === "textarea" ? (
        <textarea name={name} rows={rows} required={required} defaultValue={defaultValue} className={cls} />
      ) : (
        <input name={name} type={type} required={required} defaultValue={defaultValue} className={cls} />
      )}
    </label>
  );
}
