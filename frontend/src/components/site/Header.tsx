"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { buildNav } from "@/lib/nav";
import { dict, tr, LOCALE_COOKIE, isLocale, type Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { cn } from "@/lib/cn";

/**
 * Clean, corporate sticky header — always white background, navy content.
 * Gains a subtle shadow on scroll.
 */
export function Header({ locale: initialLocale }: { locale: Locale }) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const match = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${LOCALE_COOKIE}=`));
    const value = match ? decodeURIComponent(match.split("=")[1] ?? "") : undefined;
    if (isLocale(value)) setLocale(value);

    const onLocaleChange = (e: Event) => {
      const next = (e as CustomEvent<Locale>).detail;
      if (isLocale(next)) setLocale(next);
    };
    window.addEventListener("thmct-locale-change", onLocaleChange);
    return () => window.removeEventListener("thmct-locale-change", onLocaleChange);
  }, []);

  const nav = buildNav(locale);
  const s = (pair: Parameters<typeof tr>[0]) => tr(pair, locale);

  const ticking = useRef(false);
  const scrolledRef = useRef(false);
  useEffect(() => {
    const apply = () => {
      const y = window.scrollY;
      const next = scrolledRef.current ? y > 16 : y > 32;
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setScrolled(next);
      }
      ticking.current = false;
    };
    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(apply);
      }
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-white transition-shadow duration-200",
        scrolled
          ? "shadow-[0_2px_10px_-4px_rgba(15,40,71,0.18)] border-b border-line"
          : "border-b border-transparent"
      )}
    >
      <div className="container-page flex items-center justify-between py-3">
        {/* Official horizontal lockup — tohu + wordmark baked in */}
        <Link href="/" className="flex items-center shrink-0" onClick={() => setOpen(false)} aria-label="Te Houtaewa Māori Charitable Trust — home">
          <Image
            src="/thmct-logo-full.png"
            alt="Te Houtaewa Māori Charitable Trust"
            width={640}
            height={200}
            priority
            className="h-16 sm:h-20 lg:h-24 w-auto transition-transform duration-300 hover:scale-[1.03]"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden xl:flex items-center">
          {nav.map((item) => (
            <div key={item.label} className="relative group">
              <Link
                href={item.href}
                className="inline-flex items-center gap-1 whitespace-nowrap px-3 py-2 rounded-md text-sm font-medium text-ink/80 hover:text-kawakawa hover:bg-kawakawa-soft transition-colors"
              >
                {item.short ?? item.label}
                {item.children && <ChevronDown size={14} className="opacity-60 shrink-0" />}
              </Link>
              {item.children && (
                <div className="absolute left-0 top-full hidden group-hover:block pt-2">
                  <div className="min-w-56 rounded-lg bg-white text-ink shadow-xl border border-line overflow-hidden">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="block px-4 py-2.5 text-sm hover:bg-kawakawa-soft hover:text-kawakawa-deep"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <LanguageSwitcher locale={locale} tone="light" className="hidden sm:block" />
          <Link href="/book" className="hidden sm:inline-flex btn btn-green text-sm min-h-[40px]">
            {s(dict.ui.bookNow)}
          </Link>
          <button
            className="xl:hidden grid h-11 w-11 place-items-center rounded-md hover:bg-kawakawa-soft text-ink transition-colors"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? s(dict.ui.closeMenu) : s(dict.ui.openMenu)}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="xl:hidden bg-white text-ink border-t border-line max-h-[75vh] overflow-y-auto shadow-lg">
          <nav className="container-page py-3">
            {nav.map((item) => (
              <div key={item.label} className="border-b border-line last:border-0">
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    className="flex-1 py-3 font-medium text-ink"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      className="p-3"
                      onClick={() => setExpanded((e) => (e === item.label ? null : item.label))}
                      aria-label="Toggle submenu"
                    >
                      <ChevronDown
                        size={18}
                        className={cn("transition-transform", expanded === item.label && "rotate-180")}
                      />
                    </button>
                  )}
                </div>
                {item.children && expanded === item.label && (
                  <div className="pb-2 pl-3">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="block py-2 text-sm text-ink-soft"
                        onClick={() => setOpen(false)}
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-4 flex items-center justify-between rounded-lg border border-line px-3 py-2">
              <span className="text-sm font-medium text-ink-soft">{s(dict.ui.language)}</span>
              <LanguageSwitcher locale={locale} tone="light" />
            </div>
            <Link href="/book" className="btn btn-green w-full mt-3" onClick={() => setOpen(false)}>
              {s(dict.ui.bookAppointment)}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
