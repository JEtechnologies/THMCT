import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/PageHero";
import { caseStudies } from "@/lib/site";
import { ArrowLeft, ArrowRight, AlertCircle, Sprout, TrendingUp } from "lucide-react";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return { title: "Case Study" };
  return { title: `${c.title} — Case Study`, description: c.summary };
}

const blocks = [
  { key: "challenge", label: "The challenge", icon: <AlertCircle /> },
  { key: "approach", label: "Our approach", icon: <Sprout /> },
  { key: "outcome", label: "The outcome", icon: <TrendingUp /> },
] as const;

export default async function CaseStudyDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) notFound();

  const idx = caseStudies.findIndex((x) => x.slug === slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];

  return (
    <>
      <PageHero
        eyebrow={c.tag}
        title={c.title}
        subtitle={c.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Community", href: "/community" },
          { label: "Case Studies", href: "/community/case-studies" },
          { label: c.title },
        ]}
      />

      {/* Stat band */}
      <section className="bg-kawakawa text-cream">
        <div className="container-page py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {c.stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-heading font-extrabold text-4xl text-gold-lighter">{s.value}</div>
              <div className="mt-2 text-sm text-cream/85">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)] lg:items-start">
          <div className="space-y-8 order-2 lg:order-1">
            {blocks.map((b) => {
              const body = c[b.key];
              if (!body) return null;
              return (
                <div key={b.key}>
                  <div className="flex items-center gap-2 text-kawakawa">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-kawakawa-soft">{b.icon}</span>
                    <h2 className="text-xl font-extrabold">{b.label}</h2>
                  </div>
                  <p className="mt-4 text-ink-soft leading-relaxed prose-serif text-lg">{body}</p>
                </div>
              );
            })}

            {c.quote && (
              <blockquote className="rounded-2xl bg-sand border border-line p-8">
                <p className="font-serif italic text-xl text-kawakawa leading-snug">“{c.quote.mi ?? c.quote.en}”</p>
                {c.quote.mi && <p className="mt-2 text-sm text-ink-soft">{c.quote.en}</p>}
              </blockquote>
            )}
          </div>

          {c.image && (
            <div className="order-1 lg:order-2">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line shadow-lg">
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  sizes="(min-width: 1024px) 35vw, 90vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-4 text-xs text-ink-soft italic">
                Figures: THMCT / Cliniko-verified, 2021 – May 2025.
              </p>
            </div>
          )}
        </div>

        {/* Footer nav */}
        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/community/case-studies" className="inline-flex items-center gap-2 font-semibold text-kawakawa hover:text-kawakawa-deep">
            <ArrowLeft size={18} /> All case studies
          </Link>
          {next && next.slug !== c.slug && (
            <Link href={`/community/case-studies/${next.slug}`} className="inline-flex items-center gap-2 font-semibold text-kawakawa hover:text-kawakawa-deep">
              Next: {next.title} <ArrowRight size={18} />
            </Link>
          )}
        </div>

        <div className="mt-10">
          <Link href="/book" className="btn btn-green">Book an appointment <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
