import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  crumbs?: { label: string; href?: string }[];
}) {
  return (
    // Clean light hero — pale navy tint, no decorative gradients.
    <section className="relative bg-kawakawa-soft border-b border-line">
      <div className="container-page relative py-12 md:py-16">
        {crumbs && crumbs.length > 0 && (
          <nav className="flex items-center gap-1 text-xs text-ink-soft mb-5" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <span key={i} className="inline-flex items-center gap-1">
                {c.href ? (
                  <Link href={c.href} className="hover:text-kawakawa">{c.label}</Link>
                ) : (
                  <span className="text-ink">{c.label}</span>
                )}
                {i < crumbs.length - 1 && <ChevronRight size={12} className="opacity-50" />}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <p className="text-xs font-semibold text-kawakawa tracking-[0.14em] uppercase mb-3">
            {eyebrow}
          </p>
        )}
        <h1 className="font-heading font-extrabold text-3xl md:text-5xl leading-tight max-w-3xl text-ink">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl text-lg text-ink-soft leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
