import { PageHero } from "@/components/site/PageHero";

export const metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms & Conditions"
        subtitle="The terms that apply to your use of THMCT services and this website."
        crumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}
      />
      <section className="container-page py-14 md:py-20 max-w-3xl prose-serif text-lg text-ink-soft leading-relaxed space-y-5">
        <p><strong className="text-ink">Note:</strong> This is a placeholder that will be replaced with the Trust’s final terms before production launch.</p>
        <p>By using this website or booking services with THMCT, you agree to engage respectfully with our practitioners, kaimahi and other whānau, and to honour the tikanga of our whare.</p>
        <p>Appointment cancellations should be made at least 24 hours in advance where possible. Late cancellations may affect availability of future kōhā-based bookings for others.</p>
        <p>All rongoā, mātauranga and content on this website remains the property of THMCT and its whānau tuku iho, and may not be reproduced without permission.</p>
      </section>
    </>
  );
}
