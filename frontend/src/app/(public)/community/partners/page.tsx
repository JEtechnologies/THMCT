import { PageHero } from "@/components/site/PageHero";
import { PartnerLogo } from "@/components/site/PartnerLogo";
import { partners, maraePartnership, type Partner } from "@/lib/site";
import { ExternalLink, Home, Check } from "lucide-react";

export const metadata = { title: "Partners in Progress — Kaupapa Hoa Mahi" };

function PartnerCard({ p }: { p: Partner }) {
  return (
    <article className="card flex flex-col overflow-hidden">
      <PartnerLogo partner={p} className="h-28 w-full rounded-none border-b border-line" />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-kawakawa">{p.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{p.blurb}</p>
        {p.url && (
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-kawakawa hover:underline"
          >
            Visit website <ExternalLink size={14} />
          </a>
        )}
      </div>
    </article>
  );
}

export default function PartnersPage() {
  const delivery = partners.filter((p) => p.kind !== "funder");
  const funders = partners.filter((p) => p.kind === "funder");

  return (
    <>
      <PageHero
        eyebrow="Kaupapa Hoa Mahi"
        title="Together, we heal, grow and thrive."
        subtitle="Our supporters make our goals possible. THMCT works alongside iwi, agencies, educators and organisations to promote traditional healing, environmental stewardship and holistic wellbeing."
        crumbs={[{ label: "Home", href: "/" }, { label: "Community", href: "/community" }, { label: "Partners in Progress" }]}
      />

      <section className="container-page py-14 md:py-20">
        <h2 className="text-2xl md:text-3xl font-extrabold rule-gold">Hoa Kaipakihi — our partners</h2>
        <p className="mt-5 max-w-3xl text-ink-soft">
          The organisations we deliver alongside — health agencies, insurers, employee assistance
          providers, educators and suppliers.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {delivery.map((p) => (
            <PartnerCard key={p.name} p={p} />
          ))}
        </div>
      </section>

      <section className="bg-sand border-y border-line">
        <div className="container-page py-14 md:py-20">
          <h2 className="text-2xl md:text-3xl font-extrabold rule-gold">Ngā kaituku pūtea — our funders</h2>
          <p className="mt-5 max-w-3xl text-ink-soft">
            Grant-makers and charitable trusts whose support makes our rongoā, wellbeing and
            rangatahi kaupapa possible.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {funders.map((p) => (
              <PartnerCard key={p.name} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Ngā Marae — our community partners */}
      <section className="container-page py-14 md:py-20">
        <div className="rounded-2xl bg-kawakawa text-cream p-8 md:p-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
            <div>
              <div className="flex items-center gap-2 text-gold-lighter">
                <Home size={20} />
                <span className="text-xs font-semibold uppercase tracking-[0.14em]">{maraePartnership.heading}</span>
              </div>
              <p className="mt-4 font-heading font-extrabold text-3xl md:text-4xl text-gold-lighter">
                {maraePartnership.lead}
              </p>
              <p className="mt-4 text-cream/85 font-serif text-lg leading-relaxed">{maraePartnership.blurb}</p>
            </div>
            <ul className="space-y-4">
              {maraePartnership.points.map((p) => (
                <li key={p} className="flex items-start gap-3 rounded-xl border border-gold/25 bg-kawakawa-deep/40 p-5">
                  <Check size={18} className="text-gold-lighter mt-0.5 shrink-0" />
                  <span className="text-sm text-cream/90 leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-page pb-14 md:pb-20">
        <div className="max-w-3xl rounded-2xl border border-line bg-white p-8 md:p-10">
          <h2 className="text-2xl font-extrabold text-kawakawa">Work with us</h2>
          <p className="mt-3 leading-relaxed text-ink-soft">
            If you would like to make a positive contribution to the Northland community, we
            encourage you to make contact. We welcome those who are willing to share their time,
            resources and skills to help our whānau.
          </p>
          <a href="/contact" className="mt-6 btn btn-green inline-flex">Get in touch</a>
        </div>
      </section>
    </>
  );
}
