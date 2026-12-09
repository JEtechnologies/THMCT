import { PageHero } from "@/components/site/PageHero";
import Link from "next/link";
import { Compass, Sparkles, Leaf } from "lucide-react";

export const metadata = { title: "Tāpoi Wairua — Tourism & Cultural Experiences" };

const offerings = [
  { name: "Guided Rongoā Journeys", desc: "Immersive rongoā walks and hands-on plant learning in the ngahere." },
  { name: "Cultural Storytelling & Marae-based Retreats", desc: "Stories, karakia and tikanga shared in authentic settings." },
  { name: "Medicinal Plant Harvesting", desc: "Ethical, seasonal harvesting of rongoā rākau — kawakawa, harakeke, koromiko." },
  { name: "Workshops for Tauiwi & International Visitors", desc: "Respectful introductions to Māori healing and worldview." },
  { name: "Seasonal Wairua Tours & Wellness Days", desc: "Guided day experiences aligned to the maramataka." },
];

export default function TapoiPage() {
  return (
    <>
      <PageHero
        eyebrow="Tāpoi Wairua"
        title="Tourism can be a waka. Mātauranga is the current."
        subtitle="Together, they can carry our stories around the world — shared with integrity and aroha, honouring the living traditions of Māori healing and connection to whenua."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Tāpoi" }]}
      />
      <section className="container-page py-14 md:py-20 max-w-4xl">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: <Sparkles />, title: "Authentic", body: "Guided by whakapapa, tikanga and lived experience." },
            { icon: <Leaf />, title: "Indigenous wisdom", body: "Grounded in mātauranga tuku iho — a treasure handed down." },
            { icon: <Compass />, title: "Holistic wellbeing", body: "Care for tinana, wairua and hinengaro throughout the journey." },
          ].map((c) => (
            <div key={c.title} className="card p-6">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-kawakawa-soft text-kawakawa">{c.icon}</div>
              <h3 className="mt-4 font-bold text-kawakawa">{c.title}</h3>
              <p className="mt-2 text-sm text-ink-soft">{c.body}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-14 text-2xl font-extrabold rule-gold">Experiences we offer</h2>
        <div className="mt-6 space-y-3">
          {offerings.map((o) => (
            <div key={o.name} className="p-5 rounded-xl border border-line bg-white">
              <div className="font-bold text-kawakawa">{o.name}</div>
              <p className="mt-1 text-sm text-ink-soft">{o.desc}</p>
            </div>
          ))}
        </div>

        <Link href="/contact" className="mt-10 btn btn-green inline-flex">Explore Our Experiences</Link>
      </section>
    </>
  );
}
