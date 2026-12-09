import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { HeartHandshake, Gift, Users } from "lucide-react";
import { contact } from "@/lib/site";

export const metadata = { title: "Tautoko Us — Support" };

export default function SupportPage() {
  return (
    <>
      <PageHero
        eyebrow="Tautoko Us"
        title="Support the kaupapa"
        subtitle="Your koha helps us care for kaumātua, kuia and whānau, and grow Rongoā Māori for generations to come."
        crumbs={[{ label: "Home", href: "/" }, { label: "Support" }]}
      />
      <section className="container-page py-14 md:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="card p-7">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-kawakawa-soft text-kawakawa"><Gift /></div>
            <h2 className="mt-5 text-xl font-bold">Give a Koha</h2>
            <p className="mt-2 text-ink-soft">Contribute to our Koha Tracker — see how your gift helps Korua, Kuia & Kaumātua.</p>
            <p className="mt-3 text-xs text-gold-dark font-semibold">Annual benchmark: $320,000</p>
          </div>
          <div className="card p-7">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-kawakawa-soft text-kawakawa"><HeartHandshake /></div>
            <h2 className="mt-5 text-xl font-bold">Buy 1, Gift 1</h2>
            <p className="mt-2 text-ink-soft">When you book, sponsor a session for whānau who can’t afford one. Highlight outcomes shared on our impact page.</p>
          </div>
          <div className="card p-7">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-kawakawa-soft text-kawakawa"><Users /></div>
            <h2 className="mt-5 text-xl font-bold">Volunteer</h2>
            <p className="mt-2 text-ink-soft">Give time at our whare, community events or online — every role makes a difference.</p>
            <Link href="/volunteer" className="mt-4 inline-flex text-sm font-semibold text-kawakawa">Volunteer with us →</Link>
          </div>
        </div>

        <div className="mt-14 rounded-2xl bg-kawakawa text-cream p-8 md:p-10 text-center">
          <p className="font-serif italic text-2xl text-gold-lighter">”He aha te mea nui o te ao? He tangata, he tangata, he tangata.”</p>
          <p className="mt-4 text-cream/85">To give a koha, please get in touch:</p>
          <a href={contact.phoneHref} className="mt-4 inline-flex btn btn-gold">Call {contact.phone}</a>
        </div>
      </section>
    </>
  );
}
