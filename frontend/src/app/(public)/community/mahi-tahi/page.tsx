import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "Mahi Tahi — Work With Us",
  description: "Kotahi: unity in the community. Rongoā practitioners and those still learning across Te Tai Tokerau and Tāmaki Makaurau Auckland.",
};

export default function MahiTahiPage() {
  return (
    <>
      <PageHero
        eyebrow="Kotahi: unity in the community"
        title="Mahi Tahi"
        subtitle="Who we would like to hear from: Rongoā practitioners, and those still learning, in Kaitaia, Cable Bay, Whangārei or Tāmaki Makaurau Auckland."
      />

      <section className="container-page py-16 space-y-12 max-w-4xl">
        <div className="card p-8">
          <h2 className="text-2xl font-extrabold text-ink">What you can expect</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {[
              { title: "Manaakitanga", desc: "Care, respect, and hospitality at the centre of how we work together." },
              { title: "Clarity", desc: "Clear expectations, open communication, and honest pathways." },
              { title: "Growth", desc: "Support to learn, develop, and strengthen your practice." },
              { title: "Fairness", desc: "Consistent, fair, and transparent treatment for everyone." },
            ].map((item) => (
              <li key={item.title} className="rounded-xl bg-sand p-4 border border-line">
                <h3 className="font-bold text-kawakawa-deep">{item.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-8">
          <h2 className="text-2xl font-extrabold text-ink">Tell us your why</h2>
          <p className="mt-2 text-ink-soft">
            Before qualifications and paperwork, we start with a kōrero about your why.
          </p>
          <p className="mt-4 text-sm text-ink-soft italic">
            Our four kōrero questions will be shared with you when you reach out.
          </p>
        </div>

        <div className="card p-8 bg-kawakawa-deep text-cream">
          <h2 className="text-2xl font-extrabold">Kōrero mai</h2>
          <p className="mt-2 text-cream/80">
            Ready to start a conversation? Share your why with our team.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-gold">
              Share your why <ArrowRight size={18} />
            </Link>
            <Link href="/about/kaitiakitanga" className="btn btn-outline border-cream/30 text-cream hover:bg-white/10">
              Kaitiakitanga
            </Link>
            <Link href="/about/people" className="btn btn-outline border-cream/30 text-cream hover:bg-white/10">
              Our People
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
