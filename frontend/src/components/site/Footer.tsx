import Link from "next/link";
import { Phone, Mail, MapPin, Navigation } from "lucide-react";
import { org, contact, locations, mapsDirectionsUrl } from "@/lib/site";
import { getLocale } from "@/lib/locale";
import { dict, tr } from "@/lib/i18n";
import { Tohu } from "./Tohu";

export async function Footer() {
  const locale = await getLocale();
  const s = (pair: Parameters<typeof tr>[0]) => tr(pair, locale);

  return (
    <footer className="bg-kawakawa-deep text-cream/80 mt-20">
      <div className="container-page py-14 grid gap-10 md:grid-cols-4">
        {/* Brand — logo on a tight white badge, treated as an intentional brand stamp
            (the PNG has a white background, so pure inverting / blending modes don't work;
            a compact badge keeps the real colour lockup visible on the dark footer). */}
        <div className="md:col-span-1">
          <div className="mb-6 inline-flex items-center rounded-xl bg-white px-4 py-3 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.35)]">
            <Tohu className="h-10 w-auto" />
          </div>
          <p className="text-sm leading-relaxed text-cream/75">{org.tagline}</p>
          <p className="mt-4 font-serif italic text-gold">{org.whakatauki.mi}</p>
          <p className="text-xs text-cream/60">{org.whakatauki.en}</p>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading font-semibold text-cream mb-3">{s(dict.ui.contactHeading)}</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Phone size={15} className="text-gold" />
              <a href={contact.phoneHref} className="hover:text-gold-lighter">{contact.phone}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="text-gold" />
              <a href={`mailto:${contact.generalEmail}`} className="hover:text-gold-lighter">{contact.generalEmail}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="text-gold" />
              <a href={`mailto:${contact.bookingsEmail}`} className="hover:text-gold-lighter">{contact.bookingsEmail}</a>
            </li>
          </ul>
        </div>

        {/* Locations */}
        <div>
          <h4 className="font-heading font-semibold text-cream mb-3">{s(dict.ui.ourWhare)}</h4>
          <ul className="space-y-3 text-sm">
            {locations.filter((l) => l.isClinic).map((l) => (
              <li key={l.slug} className="flex gap-2">
                <MapPin size={15} className="text-gold mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <div className="text-cream/90 font-semibold">{l.name}</div>
                  {l.byAppointment ? (
                    <div className="text-cream/60">{l.address}</div>
                  ) : (
                    <a
                      href={mapsDirectionsUrl(`${l.name}, ${l.address}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream/60 hover:text-gold-lighter underline-offset-2 hover:underline"
                      title="Open directions in Google Maps"
                    >
                      {l.address}
                    </a>
                  )}
                  {l.hours?.map((h) => (
                    <div key={h.day} className="text-cream/50 text-xs">
                      {h.day}: {h.time}
                    </div>
                  ))}
                  {!l.byAppointment && (
                    <a
                      href={mapsDirectionsUrl(`${l.name}, ${l.address}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-gold-lighter hover:text-white"
                    >
                      <Navigation size={12} /> Get directions
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-heading font-semibold text-cream mb-3">{s(dict.ui.explore)}</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/services" className="hover:text-gold-lighter">{s(dict.nav.services)}</Link></li>
            <li><Link href="/book" className="hover:text-gold-lighter">{s(dict.ui.bookAppointment)}</Link></li>
            <li><Link href="/volunteer" className="hover:text-gold-lighter">{s(dict.nav.volunteer)}</Link></li>
            <li><Link href="/support" className="hover:text-gold-lighter">Tautoko / Support</Link></li>
            <li><Link href="/panui" className="hover:text-gold-lighter">{s(dict.nav.panuiFull)}</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/50">
          <p>© {new Date().getFullYear()} {org.name}. {org.altName}.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-gold-lighter">{s(dict.ui.privacy)}</Link>
            <Link href="/terms" className="hover:text-gold-lighter">{s(dict.ui.terms)}</Link>
            <Link href="/contact" className="hover:text-gold-lighter">{s(dict.nav.contact)}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
