import { PageHero } from "@/components/site/PageHero";
import Link from "next/link";

export const metadata = { title: "Hauora — Health & Wellbeing" };

const keyServices = [
  { name: "Mirimiri", desc: "Culturally guided bodywork to release physical and emotional tension, restore balance and support spiritual and mental wellbeing." },
  { name: "Romiromi", desc: "Deep tissue mirimiri that works through energetic blockages and long-held trauma, reconnecting body, wairua and whenua." },
  { name: "Rongoā Rākau", desc: "Herbal remedies from native plants such as kawakawa, harakeke and koromiko to support healing and strengthen mauri." },
  { name: "Wairua Healing & Karakia", desc: "Spiritual practices to clear spaces, lift mamae, and realign individuals with their whakapapa, atua and inner calm." },
  { name: "Whānau Support & Outreach", desc: "Mobile and home-based services, care plans for kaumātua and pākeke, and support for those navigating illness, grief or recovery." },
  { name: "Cliniko-based Appointments", desc: "Digital systems for seamless bookings, referrals and safe recordkeeping — modern tools with ancestral care." },
];

export default function HauoraPage() {
  return (
    <>
      <PageHero
        eyebrow="Hauora"
        title="Health is our Wealth — Ko te Hauora tō tātou Taonga."
        subtitle="Hauora is more than physical health. It is the balance of body (tinana), spirit (wairua), mind (hinengaro) and whānau. At THMCT, Hauora guides every decision and every session."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Hauora" }]}
      />
      <section className="container-page py-14 md:py-20 max-w-4xl">
        <div className="prose-serif text-lg leading-relaxed text-ink-soft">
          <p>We honour the principle that true wealth lives in our wellbeing — in the strength of our whānau, the clarity of our wairua, and the resilience of our communities.</p>
          <p className="mt-5">THMCT stands firm in the belief that Hauora is a taonga — something to be nurtured, protected and shared. We walk with those seeking reconnection, restoration and release — through mirimiri, rongoā rākau, wairua healing or karakia.</p>
        </div>

        <h2 className="mt-12 text-2xl font-extrabold rule-gold">Key Services</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {keyServices.map((s, i) => (
            <div key={s.name} className="card p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-kawakawa text-white font-bold text-sm">{i + 1}</span>
                <div className="font-bold text-kawakawa">{s.name}</div>
              </div>
              <p className="mt-3 text-sm text-ink-soft leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
        <Link href="/book" className="mt-10 btn btn-green inline-flex">Book an appointment</Link>
      </section>
    </>
  );
}
