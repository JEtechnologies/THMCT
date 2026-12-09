import Link from "next/link";
import { ArrowRight, Users, HeartHandshake, Sparkles, Zap, Award, FileText } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";

export const metadata = { title: "Community Impact — Ngā Kaupapa Hāpai Hapori" };

const sections = [
  { href: "/community/partners", icon: <Users />, name: "Partners in Progress", desc: "Kaupapa Hoa Mahi — collaborating with iwi, organisations and community groups." },
  { href: "/community/impact", icon: <Sparkles />, name: "THMCT Community Impact", desc: "Kaupapa Hāpai Hapori — verified wellbeing metrics, indicators and outcomes." },
  { href: "/community/case-studies", icon: <FileText />, name: "Case Studies", desc: "Our impact in practice — three stories grounded in verified data." },
  { href: "/community/catalyst", icon: <Zap />, name: "Catalyst for Change", desc: "Kaiārahi mō te Panonitanga — driving recognition of rongoā Māori in healthcare." },
  { href: "/community/sponsorships", icon: <Award />, name: "Visionary Sponsorships", desc: "Tautoko Matakite — hikoi, waka ama, rangatahi sport and more." },
];

export default function CommunityHub() {
  return (
    <>
      <PageHero
        eyebrow="Ngā Kaupapa Hāpai Hapori"
        title="Community Impact"
        subtitle="Bringing people together, supporting whānau and fostering strong, connected communities through Rongoā Māori."
        crumbs={[{ label: "Home", href: "/" }, { label: "Community Impact" }]}
      />
      <section className="container-page py-14 md:py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sections.map((s) => (
            <Link key={s.href} href={s.href} className="card p-7 hover:border-kawakawa transition-colors group">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-kawakawa-soft text-kawakawa">{s.icon}</div>
              <h2 className="mt-5 text-xl font-bold">{s.name}</h2>
              <p className="mt-2 text-ink-soft leading-relaxed">{s.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-kawakawa">
                Explore <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
