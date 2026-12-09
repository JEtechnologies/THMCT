import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/site/PageHero";
import { services, locations, mapsDirectionsUrl } from "@/lib/site";
import { MapPin, Navigation } from "lucide-react";

export const metadata = { title: "Whare o Rongoā" };

export default function WhareHub() {
  return (
    <>
      <PageHero
        eyebrow="Whare o Rongoā"
        title="Practitioners, treatments and bookings"
        subtitle="Explore the different types of Rongoā Māori care we offer, meet our practitioners, and book at the whare that suits you."
        crumbs={[{ label: "Home", href: "/" }, { label: "Whare o Rongoā" }]}
      />

      {/* Real whare — treatment room */}
      <section className="container-page pt-14 md:pt-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold rule-gold">A space made for healing</h2>
            <p className="mt-5 text-lg text-ink-soft font-serif leading-relaxed">
              Step inside our Whare Rongoā — a calm, culturally safe space where kawakawa, rongoā rākau and the
              care of our practitioners come together. Nau mai, haere mai.
            </p>
          </div>
          <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl border border-line shadow-lg lg:justify-self-end">
            <Image
              src="/imported/whare-treatment-room.jpg"
              alt="Inside a THMCT Whare Rongoā treatment room, with rongoā and kawakawa"
              fill
              sizes="(min-width: 1024px) 30vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <h2 className="text-2xl font-extrabold rule-gold">Types of Rongoā treatments</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s) => (
            <Link key={s.slug} href={`/services/rongoa#${s.slug}`} className="card p-6 hover:border-kawakawa transition-colors">
              <div className="text-lg font-bold text-kawakawa">{s.name}</div>
              {s.en && <div className="text-xs text-gold-dark font-semibold">{s.en}</div>}
              <p className="mt-3 text-sm text-ink-soft leading-relaxed line-clamp-3">{s.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-sand border-y border-line">
        <div className="container-page py-14">
          <h2 className="text-2xl font-extrabold rule-gold">Our whare</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            From Cape Reinga to Bombay (Ngā Pūhinui) — Whare o Rongoā across Northland and Auckland.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {locations.filter((l) => l.isClinic).map((l) => (
              <div key={l.slug} className="card p-6 bg-white flex flex-col">
                <MapPin className="text-kawakawa" />
                <div className="mt-3 font-bold">{l.name}</div>
                {l.byAppointment ? (
                  <div className="text-sm text-ink-soft">{l.address}</div>
                ) : (
                  <a
                    href={mapsDirectionsUrl(`${l.name}, ${l.address}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ink-soft underline-offset-2 hover:text-kawakawa hover:underline"
                    title="Open directions in Google Maps"
                  >
                    {l.address}
                  </a>
                )}
                {!l.byAppointment && (
                  <a
                    href={mapsDirectionsUrl(`${l.name}, ${l.address}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-kawakawa hover:text-kawakawa-deep"
                  >
                    <Navigation size={13} /> Get directions
                  </a>
                )}
                {l.byAppointment ? (
                  <Link href="/contact" className="mt-5 btn btn-green">Enquire</Link>
                ) : (
                  <Link href="/book" className="mt-5 btn btn-green">Book here</Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
