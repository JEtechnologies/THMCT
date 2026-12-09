import { PageHero } from "@/components/site/PageHero";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export const metadata = { title: "Catalyst for Change — Kaiārahi Mō te Panonitanga" };

const impact = [
  "Advocating for rongoā Māori to be recognised as a legitimate healthcare practice.",
  "Training the next generation of rongoā practitioners.",
  "Offering healing clinics, mirimiri and support for mental, physical and spiritual health.",
  "Growing intergenerational whānau programmes and cultural competency training.",
];

export default function CatalystPage() {
  return (
    <>
      <PageHero
        eyebrow="Kaiārahi Mō te Panonitanga"
        title="Catalyst for Change"
        subtitle="Driving greater recognition of rongoā Māori in healthcare, protecting cultural and environmental knowledge, and meeting the growing demand for holistic, indigenous-led wellbeing."
        crumbs={[{ label: "Home", href: "/" }, { label: "Community", href: "/community" }, { label: "Catalyst for Change" }]}
      />
      <section className="container-page py-14 md:py-20 max-w-4xl">
        <h2 className="text-2xl font-extrabold rule-gold">How we’re making an impact</h2>
        <ul className="mt-6 space-y-3">
          {impact.map((t) => (
            <li key={t} className="flex items-start gap-3 rounded-xl border border-line bg-white p-5">
              <CheckCircle2 className="text-kawakawa mt-0.5 shrink-0" size={20} />
              <span className="text-ink-soft">{t}</span>
            </li>
          ))}
        </ul>

        <div className="mt-12 p-8 rounded-2xl bg-sand border border-line text-center">
          <p className="font-serif italic text-xl text-kawakawa">
            “Join us in being a catalyst for change — help heal the land, empower our people, and preserve rongoā for future generations.”
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/volunteer" className="btn btn-green">Volunteer</Link>
            <Link href="/support" className="btn btn-outline">Give a Koha</Link>
          </div>
        </div>
      </section>
    </>
  );
}
