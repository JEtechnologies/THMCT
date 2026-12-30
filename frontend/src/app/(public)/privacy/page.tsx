import { PageHero } from "@/components/site/PageHero";
import { contact, org } from "@/lib/site";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        subtitle="How Te Houtaewa Māori Charitable Trust collects, uses, and protects your information."
        crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />
      <section className="container-page py-14 md:py-20 max-w-3xl prose-serif text-lg text-ink-soft leading-relaxed space-y-6">
        <p>
          <strong className="text-ink">{org.name}</strong> respects the mana and privacy of every whānau member, practitioner, volunteer, and visitor who interacts with our services and website. We handle all personal and health information in accordance with the <strong className="text-ink">New Zealand Privacy Act 2020</strong> and the <strong className="text-ink">Health Information Privacy Code 2020</strong>.
        </p>

        <h2 className="text-2xl font-bold text-ink pt-2">1. Information We Collect</h2>
        <p>
          We collect only the personal and health information necessary to deliver Rongoā care, manage appointments and bookings, process funded pathways (such as ACC or Health New Zealand — Te Whatu Ora), respond to general or volunteer enquiries, and meet our legal obligations.
        </p>

        <h2 className="text-2xl font-bold text-ink pt-2">2. How We Use and Store Information</h2>
        <p>
          Your information is used strictly for the purpose it was provided. Health and booking records are held securely, with access restricted to authorised kaimahi and practitioners. We do not sell, rent, or share your personal information with third parties without your explicit consent, except where required by law.
        </p>

        <h2 className="text-2xl font-bold text-ink pt-2">3. Website Forms & Cookies</h2>
        <p>
          When you submit a contact, booking, or volunteer form on this website, your details are transmitted securely to our team solely to respond to your request. We use a minimal essential cookie only to remember your chosen language preference (English or Te Reo Māori).
        </p>

        <h2 className="text-2xl font-bold text-ink pt-2">4. Your Rights — Access & Correction</h2>
        <p>
          You have the right to request access to, or correction of, any personal information we hold about you at any time. To make a request or raise a privacy question, please contact our team:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Email: <a className="text-kawakawa underline" href={`mailto:${contact.generalEmail}`}>{contact.generalEmail}</a></li>
          <li>Phone: <a className="text-kawakawa underline" href={contact.phoneHref}>{contact.phone}</a></li>
        </ul>
      </section>
    </>
  );
}
