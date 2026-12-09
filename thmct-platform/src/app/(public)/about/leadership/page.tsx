import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/site/PageHero";
import { leadership } from "@/lib/site";

export const metadata = { title: "Teresa Hart & Leadership" };

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Ngā Kaiārahi"
        title={leadership.name}
        subtitle={leadership.title}
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us", href: "/about" }, { label: "Teresa & Leadership" }]}
      />

      <section className="container-page py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div className="prose-serif text-lg leading-relaxed text-ink space-y-3">
              {leadership.intro.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div className="card p-6">
              <h2 className="font-heading font-bold text-kawakawa">Role</h2>
              <p className="mt-2 text-ink-soft">{leadership.role}</p>
              <h2 className="mt-5 font-heading font-bold text-kawakawa">Qualifications</h2>
              <p className="mt-2 text-ink-soft">{leadership.qualifications}</p>
            </div>

            <div className="prose-serif text-lg leading-relaxed text-ink-soft space-y-5">
              <p>
                From the outset, Teresa Hart’s vision has been grounded in whakapapa, collective healing and
                reclaiming traditional knowledge systems through action. Her journey is not just about creating an
                organisation, but about carving a path forward that others can walk.
              </p>
              <p>
                At the core of Teresa’s vision is a deep sense of belonging. THMCT isn’t simply a service provider —
                it is a whare, a waka and a sanctuary. A home for whānau who seek healing, reconnection and purpose.
              </p>
              <p>
                For Teresa, providing Rongoā Māori for the people of Northland is not just her job — it is her purpose.
              </p>
            </div>

            <div className="rounded-2xl bg-kawakawa text-cream p-6 md:p-8">
              <p className="font-serif italic text-xl md:text-2xl text-gold-lighter leading-snug">
                “Access to support shouldn’t depend on postcode. Connection should be as close as your device.”
              </p>
              <p className="mt-3 text-sm text-cream/85">— Teresa Hart</p>
            </div>
          </div>

          {/* Portrait + Pepeha */}
          <aside className="space-y-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line shadow-lg">
              <Image
                src="/imported/teresa-hart.png"
                alt="Ngaire Teresa Hart"
                fill
                sizes="(min-width: 1024px) 33vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="card p-7 bg-sand">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
                Whaea Teresa’s Pepeha
              </h2>
              <ul className="mt-5 space-y-2.5 font-serif text-lg leading-snug text-kawakawa">
                {leadership.pepeha.map((line) => (
                  <li key={line.value}>
                    <span className="text-ink-soft">{line.label} </span>
                    {line.value}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <div className="mt-14 max-w-3xl">
          <h2 className="text-2xl font-extrabold rule-gold">The future — Mātauranga + Tāpoi</h2>
          <p className="mt-5 prose-serif text-lg leading-relaxed text-ink-soft">
            As THMCT matures, Teresa is focused on the transformational potential of combining mātauranga Māori with
            tourism. This is not about commercialising culture — it is about sharing it with integrity, creating
            spaces for learning, healing and deep cross-cultural connection.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/about/kotahi" className="btn btn-green">Learn about Kotahi</Link>
            <Link href="/about/vision" className="btn btn-outline">Our Vision</Link>
          </div>
        </div>
      </section>
    </>
  );
}
