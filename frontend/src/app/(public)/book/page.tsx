import { PageHero } from "@/components/site/PageHero";
import { contact, locations as siteLocations, services as siteServices } from "@/lib/site";
import { BookingWizard } from "./BookingWizard";
import { Phone, Mail } from "lucide-react";

export const metadata = { title: "Book an Appointment" };

export default function BookPage() {
  const locations = siteLocations.filter((l) => l.isClinic).map((l) => ({
    slug: l.slug, name: l.name, address: l.address,
  }));
  const services = siteServices.map((s) => ({
    slug: s.slug, name: s.name, en: s.en,
  }));

  return (
    <>
      <PageHero
        eyebrow="Kua tae mai koe"
        title="Book an appointment"
        subtitle="Choose your whare, the care you need, and a time that suits. Prefer to talk? Call us — we're happy to book you in."
        crumbs={[{ label: "Home", href: "/" }, { label: "Book Now" }]}
      />

      <section className="container-page py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <BookingWizard locations={locations} services={services} />
          </div>

          <aside className="space-y-4">
            <div className="card p-6">
              <h2 className="font-bold">Prefer to talk to someone?</h2>
              <p className="mt-2 text-sm text-ink-soft">Our team can book you in and answer any questions.</p>
              <a href={contact.phoneHref} className="mt-4 flex items-center gap-2 font-semibold text-kawakawa">
                <Phone size={17} /> {contact.phone}
              </a>
              <a href={`mailto:${contact.bookingsEmail}`} className="mt-2 flex items-center gap-2 text-sm text-kawakawa">
                <Mail size={16} /> {contact.bookingsEmail}
              </a>
            </div>

            <div className="card p-6">
              <h2 className="font-bold">How we charge</h2>
              <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                <li><span className="font-semibold text-ink">ACC</span> — no cost to you.</li>
                <li><span className="font-semibold text-ink">Kōhā</span> — give what you can.</li>
                <li><span className="font-semibold text-ink">Private</span> — standard fee applies.</li>
                <li><span className="font-semibold text-ink">EAP</span> — covered by your employer.</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
