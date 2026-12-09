import { PageHero } from "@/components/site/PageHero";
import { contactPage, contactPageLocations, mapsDirectionsUrl } from "@/lib/site";
import { Phone, Mail, MapPin, Clock, AlertCircle, Navigation } from "lucide-react";
import { ContactForm } from "./ContactForm";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  const office = contactPageLocations.find((l) => !l.isClinic);
  const clinics = contactPageLocations.filter((l) => l.isClinic);

  return (
    <>
      <PageHero
        eyebrow="Whakapā mai"
        title="Contact THMCT"
        subtitle="We are here if you need to have a kōrero. You can call us, or fill out the contact form below if you have an enquiry."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="container-page py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Details */}
          <div className="lg:col-span-1 space-y-6">
            <div className="rounded-xl border border-gold/40 bg-sand p-4 flex items-start gap-3 text-sm">
              <AlertCircle size={18} className="text-gold-dark mt-0.5 shrink-0" />
              <p className="text-ink">
                <span className="font-semibold">If your enquiry is urgent, please call.</span>
              </p>
            </div>

            <div className="card p-6">
              <Phone className="text-kawakawa" />
              <h2 className="mt-3 text-lg font-bold">Phone</h2>
              <a href={contactPage.phoneHref} className="mt-2 block text-lg font-semibold text-kawakawa">
                {contactPage.phone}
              </a>
              <a href={contactPage.altPhoneHref} className="mt-1 block text-lg font-semibold text-kawakawa">
                {contactPage.altPhone}
              </a>
            </div>

            <div className="card p-6">
              <Mail className="text-kawakawa" />
              <h2 className="mt-3 text-lg font-bold">Email</h2>
              <a href={`mailto:${contactPage.bookingsEmail}`} className="mt-2 block font-semibold text-kawakawa break-words">
                {contactPage.bookingsEmail}
              </a>
              <p className="text-xs text-ink-soft">Bookings</p>
              <a href={`mailto:${contactPage.generalEmail}`} className="mt-3 block font-semibold text-kawakawa break-words">
                {contactPage.generalEmail}
              </a>
              <p className="text-xs text-ink-soft">General enquiries</p>
            </div>

            {office && (
              <div className="card p-6">
                <MapPin className="text-kawakawa" />
                <h2 className="mt-3 text-lg font-bold">{office.name}</h2>
                <p className="mt-2 text-ink-soft">{office.address}</p>
              </div>
            )}
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-extrabold rule-gold">Send us a message</h2>
            <p className="mt-4 mb-6 text-ink-soft">
              Tell us how we can help and we will get back to you as soon as we can.
            </p>
            <ContactForm />
          </div>
        </div>

        {/* Clinics */}
        <h2 className="mt-16 text-2xl md:text-3xl font-extrabold rule-gold">
          Whare Rongoā booking &amp; enquiries
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {clinics.map((l) => (
            <div key={l.slug} className="card p-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
                Whare o Rongoā Clinic
              </h3>
              <p className="mt-1 text-xl font-bold text-kawakawa">
                {l.name.replace(/^Whare o Rongoā — /, "")}
              </p>

              <div className="mt-4 flex items-start gap-2 text-ink-soft">
                <MapPin size={17} className="text-kawakawa mt-0.5 shrink-0" />
                <span>
                  {l.suburb && <span className="block">{l.suburb}</span>}
                  <a
                    href={mapsDirectionsUrl(`${l.name}, ${l.address}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-2 hover:text-kawakawa hover:underline"
                    title="Open directions in Google Maps"
                  >
                    {l.address}
                  </a>
                </span>
              </div>
              <a
                href={mapsDirectionsUrl(`${l.name}, ${l.address}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-kawakawa hover:text-kawakawa-deep"
              >
                <Navigation size={15} /> Get directions
              </a>

              {l.hours && (
                <div className="mt-4 flex items-start gap-2">
                  <Clock size={17} className="text-kawakawa mt-0.5 shrink-0" />
                  <ul className="text-sm text-ink-soft space-y-1">
                    {l.hours.map((h) => (
                      <li key={h.day}>
                        <span className="font-semibold text-ink">Clinic hours — {h.day}:</span> {h.time}
                      </li>
                    ))}
                    {l.afterHours && (
                      <li className="italic">*After hours can be arranged as required.</li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </>
  );
}
