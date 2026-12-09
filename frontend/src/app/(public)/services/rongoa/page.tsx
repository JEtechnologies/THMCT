import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/site/PageHero";
import { services, acc, contactPage } from "@/lib/site";
import { Video, ShieldCheck, Phone, Mail } from "lucide-react";

export const metadata = { title: "Rongoā Māori" };

/** The modalities offered publicly at Whare Rongoā, in the Trust's own wording. */
const whareOffers = [
  {
    name: "Karakia",
    body: "Spiritual healing through karakia/prayer. Karakia clears unwanted negative energy and ensures the healing channel is activated and open, so the clearing and healing can take place.",
    telehealth: true,
  },
  {
    name: "Whitiwhiti Kōrero",
    body: "We ensure a safe space and forum is available for cultural support, advice, and sharing kōrero and perspectives.",
    telehealth: true,
  },
  {
    name: "Mirimiri Tinana",
    body: "Mirimiri is a traditional Māori body massage healing modality that incorporates the physical, emotional and spiritual aspects of a person's wellness. It aids in releasing and relieving tension and pain that may be stored in parts of the body.",
    telehealth: false,
  },
];

export default function RongoaPage() {
  return (
    <>
      <PageHero
        eyebrow="Whare o Rongoā"
        title="Māori healing services"
        subtitle="Our objective is to provide Rongoā Māori as a dual provision in primary healthcare for Ngāpuhi Nui Tonu. Our services are available to whānau, hapū, community and iwi in the Northland region, of all ethnicities and cultural descent."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Rongoā Māori" }]}
      />

      {/* Where — with whare photo */}
      <section className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold rule-gold">Where</h2>
            <p className="mt-5 text-lg text-ink-soft leading-relaxed">
              We provide Rongoā Māori at Whare Rongoā, Kaitaia Hospital, and at Whare Rongoā Whangārei. We also offer
              telehealth services — and we can visit whānau across Ngāpuhi Nui Tonu. We can come to you.
            </p>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line shadow-lg">
            <Image
              src="/imported/ngahere-table.jpg"
              alt="A Rongoā Māori treatment table set in the ngahere, dressed with kawakawa"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section className="bg-kawakawa-soft border-y border-line">
        <div className="container-page py-14 md:py-20">
          <h2 className="text-2xl md:text-3xl font-extrabold rule-gold">At Whare Rongoā we offer</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {whareOffers.map((o) => (
              <div key={o.name} className="card p-7 bg-white">
                <h3 className="text-xl font-bold text-kawakawa">{o.name}</h3>
                <p className="mt-3 text-ink-soft leading-relaxed">{o.body}</p>
                {o.telehealth && (
                  <span className="mt-4 inline-flex items-center gap-1.5 chip bg-kawakawa-soft text-kawakawa-deep">
                    <Video size={14} /> Also by telehealth
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-gold/40 bg-sand p-5 max-w-3xl">
            <p className="text-ink">
              <span className="font-semibold">Cost: koha / donation.</span> Whare Rongoā is open Monday to Thursday,
              9:00 a.m. – 3:30 p.m., by appointment. After hours can be arranged as requested.
            </p>
          </div>

          <Link href="/book" className="mt-8 btn btn-green inline-flex">Book an appointment</Link>
        </div>
      </section>

      {/* ACC */}
      <section className="container-page py-14 md:py-20">
        <div className="max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-extrabold rule-gold">ACC rehabilitation using Rongoā Māori</h2>
          <p className="mt-5 text-lg text-ink-soft leading-relaxed">{acc.intro}</p>
          <p className="mt-4 text-ink-soft leading-relaxed">
            This rehabilitation programme is designed to restore your independence and ability to take part in
            everyday life following a brain injury, sensitive claim, or any other injury. With ACC funding we can come
            to you through telehealth, mobile outreach clinics, or by arranging a kairongoā practitioner in your area.
          </p>
        </div>

        <div className="mt-10 relative aspect-[3/2] w-full max-w-3xl overflow-hidden rounded-2xl border border-line shadow-lg">
          <Image
            src="/imported/acc-injury-care.jpg"
            alt="A THMCT practitioner supporting a client's injury recovery with rongoā Māori"
            fill
            sizes="(min-width: 1024px) 60vw, 90vw"
            className="object-cover"
          />
        </div>

        <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {acc.steps.map((s, i) => (
            <li key={s.title} className="card p-6">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-kawakawa text-white font-heading font-bold">
                {i + 1}
              </span>
              <h3 className="mt-4 font-bold text-kawakawa">{s.title}</h3>
              <p className="mt-2 text-sm text-ink-soft leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="card p-7">
            <ShieldCheck className="text-kawakawa" />
            <h3 className="mt-3 font-bold">Our ACC vendor details</h3>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-soft">Vendor number</dt>
                <dd className="font-semibold text-kawakawa">{acc.vendorNumber}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-soft">Vendor name</dt>
                <dd className="font-medium text-right">{acc.vendorName}</dd>
              </div>
            </dl>
            <div className="mt-4 space-y-1.5 text-sm">
              <a href={contactPage.phoneHref} className="flex items-center gap-2 font-semibold text-kawakawa">
                <Phone size={15} /> {contactPage.phone}
              </a>
              <a href={`mailto:${contactPage.bookingsEmail}`} className="flex items-center gap-2 font-semibold text-kawakawa">
                <Mail size={15} /> {contactPage.bookingsEmail}
              </a>
            </div>
          </div>

          <div className="card p-7">
            <h3 className="font-bold">Contacting ACC</h3>
            <p className="mt-2 text-sm text-ink-soft">
              Ask your ACC Recovery team member, or contact ACC directly to request rongoā Māori as part of your
              rehabilitation.
            </p>
            <div className="mt-4 space-y-1.5 text-sm">
              <p className="flex items-center gap-2"><Phone size={15} className="text-kawakawa" /> {acc.accPhone}</p>
              <p className="flex items-center gap-2"><Mail size={15} className="text-kawakawa" /> {acc.accEmail}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Wider service list */}
      <section className="bg-sand border-t border-line">
        <div className="container-page py-14 md:py-20">
          <h2 className="text-2xl md:text-3xl font-extrabold rule-gold">Our wider rongoā services</h2>
          <p className="mt-5 max-w-3xl text-ink-soft">
            Delivered across Kaitaia, Cable Bay and Whangārei, and through mobile outreach.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.slug} id={s.slug} className="card overflow-hidden bg-white scroll-mt-24">
                {s.image && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                    <Image
                      src={s.image}
                      alt={s.name}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-kawakawa">{s.name}</h3>
                  {s.en && <p className="text-xs font-semibold text-gold-dark">{s.en}</p>}
                  <p className="mt-3 text-sm text-ink-soft leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
