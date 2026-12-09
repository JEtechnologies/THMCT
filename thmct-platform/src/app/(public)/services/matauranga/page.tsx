import { PageHero } from "@/components/site/PageHero";
import Link from "next/link";
import Image from "next/image";
import { GraduationCap, CheckCircle2 } from "lucide-react";
import { programmes, whakatauki } from "@/lib/site";

export const metadata = { title: "Mātauranga Māori" };

export default function MataurangaPage() {
  return (
    <>
      <PageHero
        eyebrow="Mātauranga Māori"
        title="Affordable training, advice & advocacy"
        subtitle="Mātauranga Māori qualifications developed from a Māori perspective, in consultation with local whānau, hapū and iwi — and with the guidance of local Māori governance and working groups."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Mātauranga Māori" }]}
      />

      {/* Whakataukī */}
      <section className="bg-sand border-b border-line">
        <div className="container-page py-12 text-center">
          <p className="font-serif italic text-2xl md:text-3xl text-kawakawa leading-snug max-w-4xl mx-auto">
            {whakatauki.matauranga.mi}
          </p>
          <p className="mt-3 text-ink-soft">{whakatauki.matauranga.en}</p>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold rule-gold">Our programmes</h2>
            <p className="mt-5 text-lg text-ink-soft">
              Three programmes, delivered in partnership with Te Wānanga o Aotearoa. All programmes are for learners
              16 years and older, and on completion students gain an NZQA-accredited qualification.
            </p>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line shadow-lg">
            <Image
              src="/imported/maori-women.png"
              alt="Wāhine Māori — Mātauranga Māori learners"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-10 space-y-6">
          {programmes.map((p) => (
            <article key={p.code} className="card p-7 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-kawakawa-soft text-kawakawa">
                    <GraduationCap />
                  </span>
                  <div>
                    <h3 className="text-2xl font-bold text-kawakawa">{p.name}</h3>
                    <p className="text-sm font-semibold text-gold-dark">{p.provider}</p>
                  </div>
                </div>
                <span className="chip bg-kawakawa text-cream">{p.level}</span>
              </div>

              <p className="mt-5 text-ink-soft leading-relaxed">{p.summary}</p>

              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <div>
                  <h4 className="font-semibold text-ink">This course covers</h4>
                  <ul className="mt-2 space-y-1.5">
                    {p.covers.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-sm text-ink-soft">
                        <CheckCircle2 size={16} className="text-kawakawa mt-0.5 shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-ink">Entry requirements</h4>
                  <ul className="mt-2 space-y-1.5">
                    {p.entry.map((e) => (
                      <li key={e} className="flex items-start gap-2 text-sm text-ink-soft">
                        <CheckCircle2 size={16} className="text-gold-dark mt-0.5 shrink-0" />
                        <span>{e}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-line bg-sand p-5">
                <h4 className="text-sm font-semibold text-ink">Structure</h4>
                <p className="mt-1 text-sm text-ink-soft">{p.structure}</p>
                <p className="mt-3 text-sm">
                  <span className="font-semibold text-ink">On completion: </span>
                  <span className="text-kawakawa font-medium">{p.qualification}</span>
                </p>
              </div>

              <Link href="/contact" className="mt-6 btn btn-green inline-flex">
                Express your interest
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-2xl bg-kawakawa text-cream p-8 md:p-10">
          <h2 className="text-2xl font-extrabold text-gold-lighter">Advice, advocacy and recognition</h2>
          <p className="mt-3 text-cream/85 max-w-3xl leading-relaxed">
            Alongside our qualifications we provide mātauranga, affordable training, advice, advocacy and recognition
            for individuals and groups across Te Tai Tokerau.
          </p>
          <Link href="/contact" className="mt-6 btn btn-gold inline-flex">Talk to us</Link>
        </div>
      </section>
    </>
  );
}
