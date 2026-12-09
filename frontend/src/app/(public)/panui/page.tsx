import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/site/PageHero";
import { panui as getPanui } from "@/lib/site";
import { Newspaper, FileText, ExternalLink } from "lucide-react";

export const metadata = { title: "Pānui — News & Resources" };

const resources = [
  {
    title: "Rongoā Māori ACC Guidelines",
    blurb: "How you can use rongoā Māori as part of your rehabilitation if you have an injury covered by ACC.",
    href: "/book",
  },
  {
    title: "Rongoā as a Practitioner",
    blurb: "How to register with ACC as a rongoā Māori practitioner, how ACC pays for rongoā Māori services, and how clients access them.",
    href: "/contact",
  },
];

export default function PanuiPage() {
  const panui = getPanui;
  return (
    <>
      <PageHero
        eyebrow="Pānui"
        title="Pānui & Resources"
        subtitle="News, events and downloads from across our whare and community."
        crumbs={[{ label: "Home", href: "/" }, { label: "Pānui / News" }]}
      />

      <section className="container-page py-14 md:py-20">
        <h2 className="text-2xl md:text-3xl font-extrabold rule-gold">Our pānui</h2>

        <ul className="mt-10 space-y-4">
          {panui.map((p) => (
            <li key={p.title} className="card overflow-hidden flex flex-wrap items-stretch gap-0 sm:flex-nowrap">
              {p.image ? (
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-sand sm:aspect-auto sm:w-64">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(min-width: 640px) 256px, 90vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <span className="grid h-11 w-11 shrink-0 place-items-center self-start rounded-xl bg-kawakawa-soft text-kawakawa m-6">
                  <Newspaper size={20} />
                </span>
              )}
              <div className="flex-1 min-w-56 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">{p.date}</p>
                <h3 className="mt-1 text-xl font-bold text-kawakawa">{p.title}</h3>
                <p className="mt-2 text-ink-soft">{p.blurb}</p>
              </div>
            </li>
          ))}
        </ul>

        <h2 className="mt-16 text-2xl md:text-3xl font-extrabold rule-gold">Rongoā Māori resources</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {resources.map((r) => (
            <Link key={r.title} href={r.href} className="card p-7 hover:border-kawakawa transition-colors group">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-kawakawa-soft text-kawakawa">
                <FileText size={20} />
              </span>
              <h3 className="mt-4 text-xl font-bold text-kawakawa">{r.title}</h3>
              <p className="mt-2 text-ink-soft">{r.blurb}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-kawakawa">
                Learn more <ExternalLink size={15} />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-14 rounded-2xl bg-kawakawa text-cream p-8 md:p-10 text-center">
          <h2 className="text-2xl font-extrabold text-gold-lighter">Stay informed</h2>
          <p className="mt-3 text-cream/85">
            Subscribe to our mailing list to stay up to date with our latest pānui, news, events and announcements.
          </p>
          <Link href="/contact" className="mt-6 btn btn-gold inline-flex">Subscribe</Link>
        </div>
      </section>
    </>
  );
}
