import { PageHero } from "@/components/site/PageHero";
import { locations, contact, reach, mapsSearchUrl, mapsDirectionsUrl, type Location } from "@/lib/site";
import { MapPin, Clock, Phone, Car, Accessibility, Navigation, Compass } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export const metadata = { title: "Locations — Whare o Rongoā" };

function LocationCard({ l }: { l: Location }) {
  const hasMap = !l.byAppointment;
  return (
    <div className="card overflow-hidden md:grid md:grid-cols-3">
      <div className="bg-kawakawa text-cream p-8 md:col-span-1 flex flex-col justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-gold-lighter">
            {l.byAppointment ? "By appointment" : l.isClinic ? "Whare Clinic" : "Office"}
          </div>
          <h2 className="mt-2 text-2xl font-extrabold">{l.name}</h2>
          {l.suburb && <div className="mt-1 text-sm text-cream/80">{l.suburb}</div>}
        </div>
        {hasMap ? (
          <a
            href={mapsSearchUrl(`${l.name}, ${l.address}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 flex items-start gap-2 hover:text-gold-lighter"
          >
            <MapPin size={18} className="text-gold-lighter mt-0.5 shrink-0" />
            <span className="text-sm underline-offset-2 group-hover:underline">{l.address}</span>
          </a>
        ) : (
          <div className="mt-6 flex items-start gap-2">
            <MapPin size={18} className="text-gold-lighter mt-0.5 shrink-0" />
            <span className="text-sm">{l.address}</span>
          </div>
        )}
      </div>
      <div className="p-8 md:col-span-2 space-y-5">
        {l.note && <p className="text-sm leading-relaxed text-ink-soft">{l.note}</p>}
        {l.hours && (
          <div>
            <div className="flex items-center gap-2 font-semibold text-kawakawa">
              <Clock size={17} /> Clinic hours
            </div>
            <ul className="mt-2 text-sm text-ink-soft space-y-1">
              {l.hours.map((h) => (
                <li key={h.day}><span className="font-semibold text-ink">{h.day}:</span> {h.time}</li>
              ))}
              {l.afterHours && <li className="italic">After-hours can be arranged as required.</li>}
            </ul>
          </div>
        )}
        {!l.byAppointment && (
          <div className="grid gap-3 sm:grid-cols-3 text-sm">
            <div className="flex items-start gap-2"><Car size={16} className="text-kawakawa mt-0.5" /><span className="text-ink-soft">Parking available on site.</span></div>
            <div className="flex items-start gap-2"><Accessibility size={16} className="text-kawakawa mt-0.5" /><span className="text-ink-soft">Wheelchair accessible entry.</span></div>
            <a
              href={mapsDirectionsUrl(`${l.name}, ${l.address}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 font-semibold text-kawakawa hover:text-kawakawa-deep hover:underline"
            >
              <Navigation size={16} className="mt-0.5 shrink-0" /><span>Get directions</span>
            </a>
          </div>
        )}
        <div className="flex flex-wrap gap-3 pt-2">
          {l.byAppointment ? (
            <Link href="/contact" className="btn btn-green">Contact us to arrange care</Link>
          ) : (
            l.isClinic && <Link href="/book" className="btn btn-green">Book at this whare</Link>
          )}
          <a href={contact.phoneHref} className="btn btn-outline"><Phone size={16} /> Call for assistance</a>
        </div>
      </div>
    </div>
  );
}

export default function LocationsPage() {
  const northland = locations.filter((l) => l.region !== "auckland");
  const auckland = locations.filter((l) => l.region === "auckland");

  return (
    <>
      <PageHero
        eyebrow="Whare o Rongoā"
        title="Find a Rongoā Whare Clinic Near You"
        subtitle="Our whare are open to whānau across Te Tai Tokerau and Tāmaki Makaurau. After-hours appointments can be arranged when needed."
        crumbs={[{ label: "Home", href: "/" }, { label: "Locations" }]}
      />

      {/* Reach — Cape Reinga to Bombay (Ngā Pūhinui) */}
      <section className="bg-kawakawa text-cream">
        <div className="container-page py-12">
          <div className="flex items-start gap-3">
            <Compass size={22} className="text-gold-lighter mt-1 shrink-0" />
            <p className="max-w-3xl text-lg md:text-xl font-serif leading-relaxed">{reach.statement}</p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {reach.regions.map((r) => (
              <div key={r.key} className="rounded-xl border border-gold/25 bg-kawakawa-deep/40 p-6">
                <div className="text-sm font-semibold uppercase tracking-widest text-gold-lighter">{r.name}</div>
                <p className="mt-2 text-sm text-cream/85 leading-relaxed">{r.blurb}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page pt-14 md:pt-20">
        <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl border border-line shadow-lg">
          <Image
            src="/imported/whare-rongoa-sign.jpg"
            alt="THMCT & Associates — Whare Rongoā signage at our whare"
            fill
            priority
            sizes="(min-width: 1024px) 80vw, 100vw"
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-kawakawa-deep/70 to-transparent" />
          <p className="absolute bottom-5 left-6 right-6 font-serif text-lg text-cream md:text-xl">
            Nau mai, haere mai — our door is open to you and your whānau.
          </p>
        </div>
      </section>

      <section className="container-page py-14 md:py-20 space-y-10">
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold rule-gold">Te Tai Tokerau — Northland</h2>
          <div className="space-y-6">
            {northland.map((l) => <LocationCard key={l.slug} l={l} />)}
          </div>
        </div>

        {auckland.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold rule-gold">Tāmaki Makaurau — Auckland</h2>
            <div className="space-y-6">
              {auckland.map((l) => <LocationCard key={l.slug} l={l} />)}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
