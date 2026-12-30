"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Globe, Check } from "lucide-react";
import { LOCALES, LOCALE_LABEL, LOCALE_SHORT, LOCALE_COOKIE, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/**
 * Language chooser. Stores the choice in a cookie and refreshes so the
 * server-rendered labels come back in the selected language.
 */
export function LanguageSwitcher({
  locale,
  tone = "dark",
  className,
}: {
  locale: Locale;
  /** "dark" = light text (on the green header); "light" = dark text (on cream). */
  tone?: "dark" | "light";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function choose(next: Locale) {
    // One year, site-wide.
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    window.dispatchEvent(new CustomEvent("thmct-locale-change", { detail: next }));
    setOpen(false);
    startTransition(() => router.refresh());
  }

  const trigger =
    tone === "dark"
      ? "text-cream/90 hover:text-gold-lighter hover:bg-white/10"
      : "text-gold-dark hover:text-kawakawa-deep hover:bg-black/5";

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${LOCALE_LABEL[locale]}`}
        disabled={pending}
        className={cn(
          "inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-2 text-sm font-semibold transition-colors duration-300 disabled:opacity-60",
          trigger
        )}
      >
        <Globe size={16} className="shrink-0" />
        {LOCALE_SHORT[locale]}
      </button>

      {open && (
        <>
          {/* click-away */}
          <button
            aria-hidden
            tabIndex={-1}
            className="fixed inset-0 z-10 cursor-default"
            onClick={() => setOpen(false)}
          />
          <ul
            role="listbox"
            className="absolute right-0 z-20 mt-1 w-max min-w-48 overflow-hidden rounded-lg border border-line bg-white text-ink shadow-xl"
          >
            {LOCALES.map((l) => (
              <li key={l}>
                <button
                  role="option"
                  aria-selected={l === locale}
                  onClick={() => choose(l)}
                  className="flex w-full items-center justify-between gap-4 px-4 py-2.5 text-sm hover:bg-kawakawa-soft hover:text-kawakawa-deep"
                >
                  <span className="whitespace-nowrap">
                    <span className="font-semibold">{LOCALE_SHORT[l]}</span>
                    <span className="ml-2 text-ink-soft">{LOCALE_LABEL[l]}</span>
                  </span>
                  {l === locale && <Check size={15} className="text-kawakawa shrink-0" />}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
