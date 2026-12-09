import Link from "next/link";
import Image from "next/image";
import { ArrowRight, HeartHandshake, Target, Eye, Users, User, Sparkles } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { org, board, values, whakatauki, missionVision, positioning, reach } from "@/lib/site";
import { MapPin, Globe2, Handshake } from "lucide-react";

const positioningIcons: Record<string, React.ReactNode> = {
  local: <MapPin />,
  national: <Handshake />,
  global: <Globe2 />,
};

export const metadata = { title: "About Us — Ko Wai Mātou" };

const hubCards = [
  { href: "/about/purpose", icon: <Target />, label: "Our Purpose", desc: "For the people, from the heart." },
  { href: "/about/values", icon: <HeartHandshake />, label: "Our Values", desc: "Tika, Pono, Aroha and the pou that hold them up." },
  { href: "/about/vision", icon: <Eye />, label: "Our Vision", desc: "A generational transformation in Hauora Māori." },
  { href: "/about/people", icon: <Users />, label: "Our People", desc: "Trustees, kaimahi and practitioners." },
  { href: "/about/leadership", icon: <User />, label: "Teresa / Leadership", desc: "Ngaire Teresa Hart — founder & CEO." },
  { href: "/about/kotahi", icon: <Sparkles />, label: "Kotahi — Unity", desc: "One connected approach to healing." },
];

export default function AboutHub() {
  return (
    <>
      <PageHero
        eyebrow="Ko Wai Mātou"
        title={org.name}
        subtitle="For the people, from the heart. THMCT exists to provide relief, assistance, manaaki, aroha and tautoko — accessible to all backgrounds, all generations, through a kaupapa Māori lens."
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Whakataukī */}
      <section className="bg-sand border-b border-line">
        <div className="container-page py-12 text-center">
          <p className="font-serif italic text-2xl md:text-3xl text-kawakawa leading-snug max-w-4xl mx-auto">
            {whakatauki.about.mi}
          </p>
          <p className="mt-3 text-ink-soft">{whakatauki.about.en}</p>
        </div>
      </section>

      {/* Teresa Hart — founder */}
      <section className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center">
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border border-line shadow-lg">
            <Image
              src="/imported/teresa-hart.png"
              alt="Ngaire Teresa Hart — Kaiwhakahaere, THMCT"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">Our Kaiwhakahaere</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-kawakawa">Ngaire Teresa Hart</h2>
            <p className="mt-1 text-ink-soft italic">Founder · CEO · Executive Chair</p>
            <p className="mt-6 text-lg text-ink-soft font-serif leading-relaxed">
              For Teresa, providing Rongoā Māori for the people of Northland is not just her job — it is her
              purpose. She founded the Trust to weave together healing, wisdom and community across Te Tai Tokerau.
            </p>
            <Link
              href="/about/leadership"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-kawakawa hover:text-kawakawa-deep"
            >
              Read Teresa’s story <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Mission & vision, in the Trust's own words */}
      <section className="container-page pb-14">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="card p-7">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">Who we are</h2>
            <p className="mt-3 text-ink leading-relaxed">{missionVision.identity}</p>
          </div>
          <div className="card p-7">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">Our mission</h2>
            <p className="mt-3 text-ink leading-relaxed">{missionVision.mission}</p>
          </div>
          <div className="card p-7">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">Our vision</h2>
            <p className="mt-3 text-ink leading-relaxed">{missionVision.vision}</p>
          </div>
        </div>
      </section>

      {/* Lead locally · Partnership nationally · Participate globally */}
      <section className="bg-kawakawa text-cream">
        <div className="container-page py-14 md:py-20">
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gold-lighter">
              Lead locally. Partnership nationally. Participate globally.
            </h2>
            <p className="mt-4 flex items-center gap-2 text-cream/85 font-serif text-lg">
              <MapPin size={18} className="text-gold-lighter shrink-0" /> {reach.statement}
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {positioning.map((p) => (
              <div key={p.key} className="rounded-2xl border border-gold/25 bg-kawakawa-deep/40 p-7">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold/15 text-gold-lighter">
                  {positioningIcons[p.key]}
                </div>
                <h3 className="mt-5 text-xl font-bold">{p.title}</h3>
                <p className="mt-3 text-sm text-cream/85 leading-relaxed">{p.blurb}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {hubCards.map((c) => (
            <Link key={c.href} href={c.href} className="card p-7 hover:border-kawakawa transition-colors group">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-kawakawa-soft text-kawakawa">{c.icon}</div>
              <h2 className="mt-5 text-xl font-bold">{c.label}</h2>
              <p className="mt-2 text-ink-soft leading-relaxed">{c.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-kawakawa">
                Read more <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-kawakawa-soft border-y border-line">
        <div className="container-page py-14">
          <h2 className="text-2xl md:text-3xl font-extrabold rule-gold">O Mātou Uara — Our Values</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.name} className="rounded-xl border border-line bg-white p-5">
                <div className="font-bold text-kawakawa">{v.name}</div>
                <p className="mt-2 text-sm text-ink-soft leading-relaxed">{v.meaning}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-extrabold rule-gold">Kaupapa Māori</h2>
          <p className="mt-5 prose-serif text-lg leading-relaxed text-ink-soft">
            {missionVision.kaupapaMaori}
          </p>
        </div>
      </section>

      <section className="container-page pb-14">
        <h2 className="text-2xl md:text-3xl font-extrabold rule-gold">Board of Trustees</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {board.map((b) => (
            <div key={b.name} className="card p-6">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-kawakawa text-white font-heading font-bold text-lg">
                {b.name.split(" ").slice(0, 2).map((n) => n[0]).join("")}
              </div>
              <div className="mt-4 font-bold">{b.name}</div>
              <div className="mt-1 text-sm text-ink-soft">{b.role}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
