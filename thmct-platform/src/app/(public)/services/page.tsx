import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";


export const metadata = { title: "Services & Programs" };

const overview = [
  { href: "/services/rongoa", name: "Rongoā Māori", en: "Traditional Healing & Remedies", desc: "A holistic system of healing through rākau rongoā, mirimiri, whitiwhiti kōrero, karakia and wairua-based care.", image: "/imported/rongoa-plants.jpeg" },
  { href: "/services/hauora", name: "Hauora Health", en: "Holistic Māori Health & Wellbeing", desc: "Culturally grounded health services integrating traditional and modern approaches for tinana, wairua, hinengaro and whānau.", image: "/imported/facial1.webp" },
  { href: "/services/matauranga", name: "Mātauranga Māori", en: "Education, Wānanga & Workshops", desc: "Deepen your understanding of Rongoā Māori, whakapapa, tikanga and indigenous health practices.", image: "/imported/wananga-photo.webp" },
  { href: "/services/tapoi", name: "Tāpoi Wairua", en: "Tourism & Cultural Experiences", desc: "Immersive experiences that honour the living traditions of Māori healing and connection to whenua.", image: "/imported/mahingakai-940x530.jpg" },
];

export default function ServicesHub() {
  return (
    <>
      <PageHero
        eyebrow="Ā Mātou Ratonga"
        title="Services & Programs"
        subtitle="Grounded in tikanga Māori, delivered by experienced practitioners, and open to all backgrounds."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services & Programs" }]}
      />
      <section className="container-page py-14 md:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {overview.map((s) => (
            <Link key={s.href} href={s.href} className="card overflow-hidden hover:border-kawakawa transition-colors group">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-sand">
                <Image
                  src={s.image}
                  alt={`${s.name} — ${s.en}`}
                  fill
                  sizes="(min-width: 768px) 45vw, 90vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-8">
                <div className="text-2xl font-bold text-kawakawa">{s.name}</div>
                <div className="text-sm font-semibold text-gold-dark">{s.en}</div>
                <p className="mt-4 text-ink-soft leading-relaxed">{s.desc}</p>
                <span className="mt-6 inline-flex items-center gap-1 font-semibold text-kawakawa">
                  Learn more <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
