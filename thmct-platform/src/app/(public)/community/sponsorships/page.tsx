import { PageHero } from "@/components/site/PageHero";
import Link from "next/link";

export const metadata = { title: "Visionary Sponsorships — Tautoko Matakite" };

const sponsorships = [
  { name: "Te Orewai Hikoi", note: "A hikoi with a stated purpose and outcome — supported by THMCT." },
  { name: "U14 Hoopnations", note: "Youth basketball team supported by THMCT." },
  { name: "Te Tai Tokerau Horse Sports Club", note: "Supporting horses and riders across Te Tai Tokerau." },
  { name: "Hine Maia 2 — Waka Ama Sprint Nationals 2024", note: "Supporting Hine's dreams and success in waka ama." },
];

export default function SponsorshipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Tautoko Matakite"
        title="Visionary Sponsorships"
        subtitle="Past and present sponsorships that reflect our commitment to community success."
        crumbs={[{ label: "Home", href: "/" }, { label: "Community", href: "/community" }, { label: "Sponsorships" }]}
      />
      <section className="container-page py-14 md:py-20 max-w-4xl">
        <div className="space-y-4">
          {sponsorships.map((s) => (
            <div key={s.name} className="card p-6">
              <div className="text-xl font-bold text-kawakawa">{s.name}</div>
              <p className="mt-2 text-ink-soft">{s.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 p-8 rounded-2xl bg-kawakawa text-cream">
          <h2 className="text-2xl font-extrabold text-gold-lighter">Become sponsored by us — Empowerment Together</h2>
          <p className="mt-3 text-cream/85">If your mahi aligns with our kaupapa, we’d love to hear from you.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-gold">Apply for Sponsorship</Link>
            <Link href="/contact" className="btn btn-outline border-white/30 text-cream hover:bg-white/10">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
