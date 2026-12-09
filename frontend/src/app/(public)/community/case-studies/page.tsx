import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { caseStudies } from "@/lib/site";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Case Studies — Our Impact in Practice",
  description:
    "Programme case studies grounded in THMCT's own verified data — elder wellbeing, hospital integration and a sustainable kaupapa.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Kaupapa Hāpai Hapori"
        title="Case Studies"
        subtitle="How our kaupapa shows up in practice — three stories grounded in the Trust's own verified data (THMCT / Cliniko, 2021 – May 2025)."
        crumbs={[{ label: "Home", href: "/" }, { label: "Community", href: "/community" }, { label: "Case Studies" }]}
      />

      <section className="container-page py-14 md:py-20 space-y-10">
        {caseStudies.map((c, i) => (
          <Link
            key={c.slug}
            href={`/community/case-studies/${c.slug}`}
            className="card group grid overflow-hidden md:grid-cols-2 hover:border-kawakawa transition-colors"
          >
            {c.image && (
              <div className={`relative aspect-[16/10] w-full overflow-hidden bg-sand md:aspect-auto ${i % 2 ? "md:order-2" : ""}`}>
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 90vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            )}
            <div className="flex flex-col justify-center p-8 md:p-10">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-dark">{c.tag}</span>
              <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-kawakawa">{c.title}</h2>
              <p className="mt-4 text-ink-soft leading-relaxed">{c.summary}</p>
              <dl className="mt-6 grid grid-cols-3 gap-4">
                {c.stats.map((st) => (
                  <div key={st.label}>
                    <dt className="sr-only">{st.label}</dt>
                    <dd className="font-heading font-extrabold text-xl text-kawakawa leading-none">{st.value}</dd>
                    <dd className="mt-1 text-[11px] leading-tight text-ink-soft">{st.label}</dd>
                  </div>
                ))}
              </dl>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-kawakawa">
                Read the case study <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
