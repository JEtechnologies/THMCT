import { PageHero } from "@/components/site/PageHero";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        subtitle="How we collect, use and protect your information."
        crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />
      <section className="container-page py-14 md:py-20 max-w-3xl prose-serif text-lg text-ink-soft leading-relaxed space-y-5">
        <p><strong className="text-ink">Note:</strong> This is a placeholder policy that will be replaced with the Trust’s finalised, independently reviewed privacy statement before production launch. It reflects our intended commitments.</p>
        <p>Te Houtaewa Māori Charitable Trust respects the privacy of every person who interacts with our services. We collect personal and health information only for the purposes of delivering care, honouring bookings, processing insurance claims and improving our services.</p>
        <p>We hold sensitive information securely, restrict access to authorised kaimahi and practitioners, and never share your information with third parties without your consent — except where required by law.</p>
        <p>You may request access to, or correction of, your personal information at any time. To do so, contact us at <a className="text-kawakawa" href="mailto:info@thmct.org.nz">info@thmct.org.nz</a>.</p>
        <p>This policy will be developed in accordance with the Privacy Act 2020 and Health Information Privacy Code and reviewed independently before publication.</p>
      </section>
    </>
  );
}
