import Link from "next/link";
import Image from "next/image";
import { ArrowRight, HeartHandshake, GraduationCap, Compass, Leaf, Phone, MapPin, Handshake, Globe2 } from "lucide-react";
import { org, pou, services, impactStats, timeline, contact, whakatauki, partners, positioning, reach } from "@/lib/site";
import { PartnerLogo } from "@/components/site/PartnerLogo";
import { ClosureBanner } from "@/components/site/ClosureBanner";
import { HeroIllustration, TiltedIllustration } from "@/components/site/HeroIllustration";
import { Reveal } from "@/components/site/Reveal";

const pouIcons: Record<string, React.ReactNode> = {
  hauora: <HeartHandshake />,
  matauranga: <GraduationCap />,
  tapoi: <Compass />,
};

const positioningIcons: Record<string, React.ReactNode> = {
  local: <MapPin />,
  national: <Handshake />,
  global: <Globe2 />,
};

export default function HomePage() {
  return (
    <>
      <ClosureBanner />
      {/* ---------------- HERO — clean, corporate ---------------- */}
      <section className="relative bg-white overflow-hidden">
        <div className="container-page relative py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
            <Reveal>
              <p className="inline-flex items-center gap-2 text-kawakawa text-sm font-semibold tracking-wide mb-5 uppercase">
                <Leaf size={16} /> {org.principle}
              </p>
              <h1 className="font-heading font-extrabold text-4xl md:text-5xl xl:text-6xl leading-[1.05] text-ink">
                {org.mission}
              </h1>
              <p className="mt-4 text-xl md:text-2xl font-bold text-kawakawa">
                {org.vision}
              </p>
              <p className="mt-3 max-w-xl text-lg text-ink-soft leading-relaxed">
                {org.subline}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-green">
                  Start with a kōrero <ArrowRight size={18} />
                </Link>
                <Link href="/services" className="btn btn-outline">
                  Three interconnected pou
                </Link>
              </div>

              <p className="mt-8 text-sm text-ink-soft flex items-start gap-2">
                <MapPin size={16} className="text-teal mt-0.5 shrink-0" />
                <span>{reach.statement}</span>
              </p>
            </Reveal>

            <Reveal delay={150}>
              <HeroIllustration />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- THREE POU ---------------- */}
      <section className="bg-sand border-y border-line">
        <div className="container-page py-16 md:py-20">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-extrabold rule-gold">Three interconnected pou</h2>
            <p className="mt-5 text-ink-soft text-lg">
              Our Rongoā — healing — weaves together three pillars, sharing knowledge and cultural
              experience to create wellbeing of both body and mind.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {pou.map((p) => (
              <div key={p.key} className="card p-7 hover:shadow-md transition-shadow">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-kawakawa-soft text-kawakawa">
                  {pouIcons[p.key]}
                </div>
                <h3 className="mt-5 text-2xl font-bold text-ink">{p.name}</h3>
                <p className="text-sm font-medium text-teal">{p.en}</p>
                <p className="mt-3 text-ink-soft leading-relaxed">{p.blurb}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SERVICES ---------------- */}
      <section className="bg-white">
        <div className="container-page py-16 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-extrabold rule-gold">Rongoā Services</h2>
              <p className="mt-5 text-ink-soft text-lg">
                Traditional healing grounded in tikanga, delivered across Kaitaia, Cable Bay and
                Whangārei.
              </p>
            </div>
            <Link href="/services" className="btn btn-outline">See all services</Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((s) => (
              <Link
                key={s.slug}
                href={`/services/rongoa#${s.slug}`}
                className="card overflow-hidden bg-white hover:border-kawakawa transition-colors group"
              >
                {s.image && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                    <Image
                      src={s.image}
                      alt={`${s.name} — ${s.en ?? ""}`.trim()}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-ink">{s.name}</h3>
                    <ArrowRight size={18} className="text-kawakawa opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  {s.en && <p className="text-sm font-medium text-kawakawa">{s.en}</p>}
                  <p className="mt-3 text-sm text-ink-soft leading-relaxed line-clamp-3">{s.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- IMPACT — navy band ---------------- */}
      <section className="bg-kawakawa text-cream">
        <div className="container-page py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
          {impactStats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-heading font-extrabold text-3xl md:text-4xl text-gold">{s.value}</div>
              <div className="mt-1 text-sm text-cream/85">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- POSITIONING ---------------- */}
      <section className="bg-white">
        <div className="container-page py-16 md:py-20">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-extrabold rule-gold">
              Lead locally. Partnership nationally. Participate globally.
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {positioning.map((p) => (
              <div key={p.key} className="card p-7 hover:shadow-md transition-shadow">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-teal-soft text-teal">
                  {positioningIcons[p.key]}
                </div>
                <h3 className="mt-5 text-xl font-bold text-kawakawa">{p.title}</h3>
                <p className="mt-3 text-ink-soft leading-relaxed">{p.blurb}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- OUR STORY ---------------- */}
      <section className="bg-sand border-y border-line">
        <div className="container-page py-16 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
            <TiltedIllustration
              src="/illustrations/our-story.jpg"
              alt="Our story — a stylised whare framed by kawakawa leaves, fern fronds and koru spirals"
              aspect="aspect-[4/3]"
              bg="bg-white border border-line"
              padding="p-6"
              withDecor={false}
              withFloat={false}
            />
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-kawakawa rule-gold">Our Story</h2>
              <p className="mt-5 text-ink-soft text-lg leading-relaxed">
                From a beach challenge in 1991 to Whare Rongoā clinics today — a path rooted in tikanga,
                honouring those who came before and uplifting those yet to come.
              </p>
              <Link href="/about" className="mt-6 inline-flex items-center gap-2 font-semibold text-kawakawa hover:text-kawakawa-deep">
                Read our full history <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.filter((t) => !t.future).slice(0, 4).map((m) => (
              <div key={m.date} className="rounded-xl border border-line bg-white p-5">
                <div className="text-xs font-mono text-teal">{m.date}</div>
                <div className="mt-1 font-bold text-kawakawa">{m.title}</div>
                <p className="mt-2 text-sm text-ink-soft leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- TAUTOKO US — clean white cards ---------------- */}
      <section className="bg-white">
        <div className="container-page py-16 md:py-20">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-kawakawa">Tautoko Us</h2>
            <p className="mt-3 text-ink-soft text-lg">
              Your koha helps us care for kaumātua, kuia and whānau, and grow Rongoā Māori for
              generations to come. Whether you give, volunteer, or partner with us — there is a
              place for you in our waka.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                href: "/support",
                title: "Koha",
                body: "Give what you can — every koha carries the kaupapa forward and keeps care within reach for whānau.",
                cta: "Give a Koha",
              },
              {
                href: "/volunteer",
                title: "Volunteer",
                body: "Join our growing community of volunteers and positively impact the lives of your whānau & community.",
                cta: "Express Interest",
              },
              {
                href: "/community/partners",
                title: "Partner With Us",
                body: "Organisations, funders and iwi partners — walk with us and help grow Rongoā Māori across Te Tai Tokerau.",
                cta: "Meet Our Partners",
              },
            ].map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="card p-7 hover:border-kawakawa hover:shadow-md transition-all group"
              >
                <h3 className="text-xl font-bold text-ink">{c.title}</h3>
                <p className="mt-3 text-sm text-ink-soft leading-relaxed">{c.body}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold text-kawakawa group-hover:text-kawakawa-deep">
                  {c.cta} <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-kawakawa text-cream p-8 md:p-10 grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
            <div>
              <p className="font-serif italic text-xl md:text-2xl text-gold leading-snug">
                “{whakatauki.home.mi}”
              </p>
              <p className="mt-2 text-sm text-cream/75">{whakatauki.home.en}</p>
            </div>
            <a
              href={contact.phoneHref}
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-white hover:bg-white/10 transition-colors"
            >
              <Phone size={18} /> Talk to us — {contact.phone}
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- PARTNERS & FUNDERS ---------------- */}
      <section className="bg-sand border-t border-line">
        <div className="container-page py-14 md:py-16">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-extrabold text-kawakawa">Hoa Kaipakihi</h2>
            <p className="mt-2 text-ink-soft">Our supporters making our goals possible</p>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {partners
              .filter((p) => p.logo)
              .map((p) => (
                <li key={p.name}>
                  {p.url ? (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={p.name}
                      className="block rounded-lg bg-white border border-line transition-shadow hover:shadow-md"
                    >
                      <PartnerLogo partner={p} className="h-24 rounded-lg" />
                    </a>
                  ) : (
                    <PartnerLogo partner={p} className="h-24 rounded-lg bg-white border border-line" />
                  )}
                </li>
              ))}
          </ul>

          <div className="mt-8 text-center">
            <Link href="/community/partners" className="inline-flex items-center gap-2 font-semibold text-kawakawa hover:text-kawakawa-deep">
              Meet our partners <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
