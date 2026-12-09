import { PageHero } from "@/components/site/PageHero";
import { values } from "@/lib/site";

export const metadata = { title: "Our Values — O Mātou Uara" };

export default function ValuesPage() {
  return (
    <>
      <PageHero
        eyebrow="O Mātou Uara"
        title="Values that shape how we act, connect and care."
        subtitle="Rooted in a Māori worldview and guided by Tika, Pono and Aroha."
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us", href: "/about" }, { label: "Our Values" }]}
      />
      <section className="container-page py-14 md:py-20">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <div key={v.name} className="card p-6 hover:border-kawakawa transition-colors">
              <div className="text-2xl font-bold text-kawakawa">{v.name}</div>
              <p className="mt-3 text-ink-soft leading-relaxed">{v.meaning}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 p-8 rounded-2xl bg-kawakawa text-cream text-center">
          <p className="font-serif italic text-2xl md:text-3xl text-gold-lighter">
            “He aha te mea nui o te ao? He tangata, he tangata, he tangata.”
          </p>
          <p className="mt-3 text-cream/85">What is the most important thing in the world? It is people, it is people, it is people.</p>
        </div>
      </section>
    </>
  );
}
