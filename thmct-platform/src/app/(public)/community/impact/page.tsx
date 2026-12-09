import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import {
  impactStats,
  wellbeingIndicators,
  impactToDate,
  valueMetrics,
  financialGrowth,
  caseStudies,
} from "@/lib/site";
import { HeartPulse, TrendingUp, Info, ArrowRight } from "lucide-react";

export const metadata = { title: "THMCT Community Impact Initiative" };

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Kaupapa Hāpai Hapori"
        title="Our Impact — the difference our care makes"
        subtitle="Culturally grounded rongoā Māori that restores wellbeing, reconnects whānau to ancestral knowledge, and delivers measurable outcomes. Figures are THMCT / Cliniko-verified, 2021 – May 2025."
        crumbs={[{ label: "Home", href: "/" }, { label: "Community", href: "/community" }, { label: "THMCT Community Impact" }]}
      />

      {/* Headline band */}
      <section className="bg-kawakawa text-cream">
        <div className="container-page py-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {impactStats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-heading font-extrabold text-3xl md:text-4xl text-gold-lighter">{s.value}</div>
              <div className="mt-1 text-sm text-cream/85">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Wellbeing metrics & indicators */}
      <section className="container-page py-14 md:py-20">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-kawakawa">
            <HeartPulse size={20} />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">Cliniko-verified 2024–2025</span>
          </div>
          <h2 className="mt-3 text-2xl md:text-3xl font-extrabold rule-gold">Wellbeing metrics &amp; indicators</h2>
          <p className="mt-5 text-ink-soft text-lg">
            What whānau tell us after receiving care through our Whare o Rongoā.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {wellbeingIndicators.map((m) => (
            <div key={m.label} className="card p-7 text-center">
              <div className="font-heading font-extrabold text-4xl text-kawakawa">{m.value}</div>
              <div className="mt-2 text-sm text-ink-soft leading-relaxed">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Delivered to date */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {impactToDate.map((s) => (
            <div key={s.label} className="rounded-xl border border-line bg-sand p-6">
              <div className="font-heading font-extrabold text-2xl text-gold-dark">{s.value}</div>
              <div className="mt-1 text-sm text-ink-soft">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Case studies */}
      <section className="bg-sand border-y border-line">
        <div className="container-page py-14 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <h2 className="text-2xl md:text-3xl font-extrabold rule-gold">Case studies</h2>
              <p className="mt-5 text-ink-soft text-lg">
                How our kaupapa shows up in practice — grounded in the Trust&rsquo;s own verified data.
              </p>
            </div>
            <Link href="/community/case-studies" className="inline-flex items-center gap-1 font-semibold text-kawakawa hover:text-kawakawa-deep">
              View all case studies <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {caseStudies.map((c) => (
              <Link
                key={c.slug}
                href={`/community/case-studies/${c.slug}`}
                className="card group overflow-hidden bg-white flex flex-col hover:border-kawakawa transition-colors"
              >
                {c.image && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                    <Image
                      src={c.image}
                      alt={c.title}
                      fill
                      sizes="(min-width: 1024px) 30vw, 90vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-widest text-gold-dark">{c.tag}</span>
                  <h3 className="mt-2 text-xl font-bold text-kawakawa">{c.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{c.summary}</p>
                  <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-5">
                    {c.stats.map((st) => (
                      <div key={st.label}>
                        <dt className="sr-only">{st.label}</dt>
                        <dd className="font-heading font-extrabold text-lg text-kawakawa leading-none">{st.value}</dd>
                        <dd className="mt-1 text-[11px] leading-tight text-ink-soft">{st.label}</dd>
                      </div>
                    ))}
                  </dl>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-kawakawa">
                    Read the case study <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Value / cost-efficiency */}
      <section className="container-page py-14 md:py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-extrabold rule-gold">Cost-efficient, kaupapa-driven care</h2>
          <p className="mt-5 text-ink-soft text-lg">
            Culturally grounded care that also protects the public purse.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {valueMetrics.map((m) => (
            <div key={m.label} className="card p-7">
              <div className="font-heading font-extrabold text-3xl text-kawakawa">{m.value}</div>
              <div className="mt-2 text-sm text-ink-soft leading-relaxed">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Financial growth */}
      <section className="bg-kawakawa text-cream">
        <div className="container-page py-14 md:py-20">
          <div className="flex items-center gap-2 text-gold-lighter">
            <TrendingUp size={20} />
            <span className="text-xs font-semibold uppercase tracking-[0.14em]">Financial growth</span>
          </div>
          <h2 className="mt-3 text-2xl md:text-3xl font-extrabold">From survival to sustainability</h2>
          <p className="mt-5 max-w-3xl text-cream/85 text-lg font-serif leading-relaxed">{financialGrowth.note}</p>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {financialGrowth.income.map((y) => (
              <div key={y.year} className="rounded-xl border border-gold/25 bg-kawakawa-deep/40 p-6 text-center">
                <div className="text-xs font-semibold uppercase tracking-widest text-gold-lighter">{y.year}</div>
                <div className="mt-2 font-heading font-extrabold text-2xl">{y.value}</div>
              </div>
            ))}
            {financialGrowth.highlights.map((h) => (
              <div key={h.label} className="rounded-xl border border-gold/40 bg-gold/10 p-6 text-center">
                <div className="font-heading font-extrabold text-3xl text-gold-lighter">{h.value}</div>
                <div className="mt-1 text-sm text-cream/85">{h.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programmes note */}
      <section className="container-page py-14 md:py-20">
        <div className="max-w-3xl rounded-xl border border-gold/40 bg-sand p-6 flex items-start gap-3 text-sm text-ink-soft">
          <Info size={18} className="text-gold-dark mt-0.5 shrink-0" />
          <p>
            <span className="font-semibold text-ink">More programmes coming soon.</span> Kaumātua and rangatahi
            wānanga, whānau workshops and community healing sessions will be published here as the Trust confirms
            their public names and outcomes.{" "}
            <Link href="/contact" className="font-semibold text-kawakawa hover:underline">
              Talk to us <ArrowRight size={13} className="inline" />
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
