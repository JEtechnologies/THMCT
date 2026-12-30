import { PageHero } from "@/components/site/PageHero";
import { contact, org } from "@/lib/site";

export const metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms & Conditions"
        subtitle={`The terms that apply to your use of ${org.name} services and this website.`}
        crumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}
      />
      <section className="container-page py-14 md:py-20 max-w-3xl prose-serif text-lg text-ink-soft leading-relaxed space-y-6">
        <h2 className="text-2xl font-bold text-ink">1. Respectful Engagement & Tikanga</h2>
        <p>
          By using this website or booking services with {org.name}, you agree to engage respectfully with our practitioners, kaimahi, and other whānau, and to honour the tikanga of our Whare Rongoā.
        </p>

        <h2 className="text-2xl font-bold text-ink pt-2">2. Bookings & Cancellations</h2>
        <p>
          Appointments can be requested online or by calling <a className="text-kawakawa underline" href={contact.phoneHref}>{contact.phone}</a>. If you need to cancel or reschedule, please give at least 24 hours’ notice where possible so that koha-based and funded appointments remain available for other whānau.
        </p>

        <h2 className="text-2xl font-bold text-ink pt-2">3. Health & Care Disclaimer</h2>
        <p>
          Our Rongoā services support holistic wellbeing across wairua, hinengaro, tinana, and whānau. Information on this website is for general guidance only and does not replace urgent medical care. For urgent health needs, please contact your GP, call Healthline, or dial 111 in an emergency.
        </p>

        <h2 className="text-2xl font-bold text-ink pt-2">4. Intellectual Property & Mātauranga</h2>
        <p>
          All Rongoā, mātauranga, branding, and content on this website remain the property of {org.name} and its whānau tuku iho, and may not be reproduced or redistributed without prior written permission.
        </p>

        <h2 className="text-2xl font-bold text-ink pt-2">5. Contact</h2>
        <p>
          For any questions about these terms, please email <a className="text-kawakawa underline" href={`mailto:${contact.generalEmail}`}>{contact.generalEmail}</a> or call <a className="text-kawakawa underline" href={contact.phoneHref}>{contact.phone}</a>.
        </p>
      </section>
    </>
  );
}
