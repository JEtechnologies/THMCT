import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "Kaitiakitanga",
  description: "Our commitment to manaakitanga, kaitiakitanga, tikanga, natural justice, and responsibility to future generations.",
};

const sections = [
  "Manaakitanga",
  "Kaitiakitanga",
  "Our people are not disposable",
  "Tikanga and legal obligations",
  "Natural justice and fair process",
  "Managing conflicts of interest",
  "Confidentiality",
  "Responsibility to future generations",
  "Our commitment",
];

export default function KaitiakitangaPage() {
  return (
    <>
      <PageHero
        eyebrow="Ko Wai Mātou — About"
        title="Kaitiakitanga"
        subtitle="How we care for our people, uphold tikanga and legal obligations, and honour our responsibility to future generations."
      />

      <section className="container-page py-16 max-w-4xl space-y-6">
        {sections.map((heading) => (
          <div key={heading} className="card p-6">
            <h2 className="text-xl font-extrabold text-kawakawa-deep">{heading}</h2>
          </div>
        ))}
      </section>
    </>
  );
}
