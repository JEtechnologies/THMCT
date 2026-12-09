import { Info } from "lucide-react";

/**
 * Placeholder initiative cards.
 * These are intentionally generic — the Master Build Prompt explicitly instructs
 * NOT to invent official initiative names/outcomes. Real content lands via Admin CMS.
 */
export function PlaceholderInitiatives({ count = 3, prefix = "Initiative" }: { count?: number; prefix?: string }) {
  return (
    <>
      <div className="rounded-xl border border-gold/40 bg-sand p-4 flex items-start gap-3 text-sm text-ink-soft">
        <Info size={18} className="text-gold-dark mt-0.5 shrink-0" />
        <p><span className="font-semibold text-ink">Content coming soon.</span> These initiatives will be published here as the Trust confirms their public names and outcomes. Manageable via the Admin panel.</p>
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="card p-6">
            <div className="text-xs font-semibold text-gold-dark uppercase tracking-widest">{prefix} {i + 1}</div>
            <div className="mt-2 h-4 w-2/3 rounded bg-line" />
            <div className="mt-3 space-y-2">
              <div className="h-3 rounded bg-line-soft" />
              <div className="h-3 rounded bg-line-soft w-5/6" />
              <div className="h-3 rounded bg-line-soft w-4/6" />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
