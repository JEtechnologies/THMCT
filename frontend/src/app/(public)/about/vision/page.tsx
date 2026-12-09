import { PageHero } from "@/components/site/PageHero";
import { timeline } from "@/lib/site";
import { Leaf, HeartPulse, Users } from "lucide-react";

export const metadata = { title: "Our Vision — Tā Mātou Moemoeā" };

const cards = [
  { icon: <Leaf />, title: "Revitalising Rongoā Māori", body: "Protecting and growing traditional Māori healing practices — preserving what has been entrusted to us and teaching it forward." },
  { icon: <HeartPulse />, title: "Strengthening Māori Wellbeing", body: "Holistic health for tinana, wairua, hinengaro and whānau — integrating traditional and modern approaches." },
  { icon: <Users />, title: "Empowering Communities", body: "Knowledge and access for all whānau — workshops, wānanga and outreach that make Rongoā Māori accessible." },
];

export default function VisionPage() {
  const future = timeline.find((t) => t.future);
  return (
    <>
      <PageHero
        eyebrow="Tā Mātou Moemoeā"
        title="A generational transformation in wellbeing."
        subtitle="Where Hauora Māori evolves from one of Aotearoa's greatest challenges into one of its greatest successes — carried in the waka of tradition and innovation, powered by Kotahi."
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us", href: "/about" }, { label: "Our Vision" }]}
      />
      <section className="container-page py-14 md:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <div key={c.title} className="card p-7">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-kawakawa-soft text-kawakawa">{c.icon}</div>
              <h2 className="mt-5 text-xl font-bold">{c.title}</h2>
              <p className="mt-2 text-ink-soft leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>

        {future && (
          <div className="mt-14 rounded-2xl border-2 border-gold p-8 md:p-10 bg-sand">
            <div className="text-xs font-semibold tracking-widest uppercase text-gold-dark">Future Vision</div>
            <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-kawakawa">{future.date}</h2>
            <p className="mt-4 text-ink-soft leading-relaxed max-w-3xl">{future.desc}</p>
          </div>
        )}
      </section>
    </>
  );
}
