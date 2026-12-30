import { PageHero } from "@/components/site/PageHero";
import Link from "next/link";

export const metadata = { title: "Awhi tautoko" };

export default function SponsorshipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Community"
        title="Awhi tautoko"
        subtitle="Supporting community initiatives that align with our kaupapa."
        crumbs={[{ label: "Home", href: "/" }, { label: "Community", href: "/community" }, { label: "Awhi tautoko" }]}
      />
      <section className="container-page py-14 md:py-20 max-w-4xl">
        <div className="p-8 rounded-2xl bg-kawakawa text-cream">
          <h2 className="text-2xl font-extrabold text-gold-lighter">Awhi tautoko — Empowerment Together</h2>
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
