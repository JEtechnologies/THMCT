import { PageHero } from "@/components/site/PageHero";

export const metadata = { title: "Kotahi — Unity in the Community" };

export default function KotahiPage() {
  return (
    <>
      <PageHero
        eyebrow="Ngā Uara Matua"
        title="Kotahi — Unity in the Community"
        subtitle="One connected approach to healing and service — shaping how we relate, collaborate and grow with others."
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us", href: "/about" }, { label: "Kotahi" }]}
      />
      <section className="container-page py-14 md:py-20 max-w-3xl prose-serif text-lg leading-relaxed text-ink">
        <p>At the heart of THMCT lies a commitment to Kotahi — Unity in the Community. This principle doesn’t just guide how we deliver services; it shapes how we relate, collaborate and grow with others.</p>
        <p className="mt-6">We seek to align with all services, organisations and networks that operate with shared values — building a unified, culturally grounded health and wellbeing sector across Aotearoa. Whether mainstream or indigenous-led, if the kaupapa is about integrity, equity and collective uplift, THMCT is ready to walk alongside.</p>

        <div className="not-prose mt-10 grid gap-4 sm:grid-cols-2">
          {[
            "Reclaiming Hauora Māori as a national model of excellence.",
            "Restoring balance for individuals, whānau and hapori.",
            "Uplifting all people, Māori and non-Māori, across all ages.",
            "Weaving traditional knowledge and contemporary practice.",
          ].map((t) => (
            <div key={t} className="p-5 rounded-xl border border-line bg-sand">
              <p className="text-ink">{t}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
