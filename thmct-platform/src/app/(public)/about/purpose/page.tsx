import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { pou } from "@/lib/site";

export const metadata = { title: "Our Purpose — Tā Mātou Kaupapa" };

export default function PurposePage() {
  return (
    <>
      <PageHero
        eyebrow="Tā Mātou Kaupapa"
        title="For the people, from the heart."
        subtitle="We serve whānau and communities with a commitment to unity, restoration and transformation — bridging traditional and contemporary approaches so the wisdom of our tūpuna lives on and remains accessible to all."
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us", href: "/about" }, { label: "Our Purpose" }]}
      />
      <section className="container-page py-14 md:py-20 max-w-3xl">
        <p className="text-lg text-ink leading-relaxed">
          Our purpose is activated through three key pou:
        </p>
        <div className="mt-8 space-y-4">
          {pou.map((p) => (
            <div key={p.key} className="card p-6">
              <div className="text-xl font-bold text-kawakawa">{p.name}</div>
              <div className="text-sm text-gold-dark font-semibold">{p.en}</div>
              <p className="mt-2 text-ink-soft">{p.blurb}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-xl bg-sand border border-line">
          <p className="font-serif italic text-xl text-kawakawa">
            “Nāu te rourou, nāku te rourou, ka ora ai te iwi.”
          </p>
          <p className="mt-1 text-sm text-ink-soft">With your basket and with my basket, the people will thrive.</p>
        </div>

        <Link href="/community/impact" className="mt-10 btn btn-green inline-flex">See Our Impact</Link>
      </section>
    </>
  );
}
