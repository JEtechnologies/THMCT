import Image from "next/image";
import { PageHero } from "@/components/site/PageHero";
import { board } from "@/lib/site";

export const metadata = { title: "Our People — Ngā Tāngata" };

const practitioners = [
  { name: "Aimee Martin", hapu: "Tapuika — Te Arawa", quals: "Diploma in Beauty Therapy; Lymphatic drainage & Swedish massage; currently studying Rongoā Māori Level 4.", intro: "Passionate about Rongoā pani (natural skincare) with a hands-on mirimiri & romiromi approach. He tangata, he tangata, he tangata." },
  { name: "Andrew Allison", hapu: "Canadian", quals: "Student and whāngai of the late Pauline Murphy (Rini) since April 1998 — learned her family style of healing (Waihou, North Hokianga).", intro: "Immigrated from Eastern Ontario, Canada in 1997. Learned from Pauline in Lyall Bay and stayed with her until she passed near the Mangamuka Ranges." },
  { name: "Whaea Esta Proctor", hapu: "THMCT Whare Rongoā", quals: "Mirimiri Kaitiaki — decades of bodywork and community leadership.", intro: "Offers Mirimiri grounded in tikanga Māori and guided by Tika, Pono and Aroha, working with tinana, hinengaro and wairua to restore balance and strengthen mauri." },
  { name: "Yuko Wulff", hapu: "Japanese", quals: "Registered Reiki Master; Foot Reflexology Instructor; Yamauchi Method Diploma.", intro: "Moved to the Far North in 2015. Aims not only to reduce pain but also to heal mind and spirit." },
  { name: "Karryn Williams", hapu: "Te Āti Haunui-a-Pāpārangi", quals: "Contact Care Flinchlock Release.", intro: "A lifelong belief in natural and holistic wellbeing. Through rongoā Māori, aims to support whānau in finding balance across body, mind and spirit." },
  { name: "Tasha Reihana", hapu: "Samoan, Cook Island and Tahitian", quals: "Bachelor of Humanities (Policy and Business).", intro: "Taught fofo (Samoan massage) by her grandmother. Having navigated cancer herself, hopes to walk alongside whānau facing cancer with greater ease, care and gentleness." },
];

export default function PeoplePage() {
  return (
    <>
      <PageHero
        eyebrow="Ngā Tāngata"
        title="The people behind THMCT."
        subtitle="Trustees, kaimahi, practitioners, cleaners, gardeners — and our kuia and kaumātua taumata, who each play a vital role in upholding our kaupapa."
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us", href: "/about" }, { label: "Our People" }]}
      />

      {/* The strength of the kaupapa — verified figures (THMCT / Cliniko, 2021–May 2025) */}
      <section className="bg-kawakawa text-cream">
        <div className="container-page py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "8,653+", label: "Appointments delivered (2021–2025)" },
            { value: "2,000+", label: "Appointments every year" },
            { value: "7-day", label: "Service across our whare" },
            { value: "12+", label: "New practitioners in training" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-heading font-extrabold text-3xl md:text-4xl text-gold-lighter">{s.value}</div>
              <div className="mt-1 text-sm text-cream/85">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Kaumātua & Kuia — the taumata behind the kaupapa */}
      <section className="container-page py-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] lg:items-center">
          <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl border border-line shadow-lg">
            <Image
              src="/imported/kaumatua-ngahere.jpg"
              alt="A kaumātua of the whare in the ngahere"
              fill
              sizes="(min-width: 1024px) 30vw, 90vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">Ngā Kaumātua me ngā Kuia</p>
            <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-kawakawa">The taumata we walk beside</h2>
            <p className="mt-5 text-lg text-ink-soft font-serif leading-relaxed">
              Our kuia and kaumātua taumata hold the mātauranga that grounds every wānanga, every karakia and every
              treatment offered at Whare Rongoā. Their guidance keeps the kaupapa tika, pono and full of aroha.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page pb-12">
        <h2 className="text-2xl md:text-3xl font-extrabold rule-gold">Board of Trustees</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {board.map((b) => (
            <div key={b.name} className="card p-6">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-kawakawa text-white font-heading font-bold">
                {b.name.split(" ").slice(0, 2).map((n) => n[0]).join("")}
              </div>
              <div className="mt-4 font-bold">{b.name}</div>
              <div className="mt-1 text-sm text-ink-soft">{b.role}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sand border-y border-line">
        <div className="container-page py-14">
          <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl border border-line shadow-lg">
            <Image
              src="/imported/team-ngahere.jpg"
              alt="THMCT rōpū standing together in the ngahere"
              fill
              sizes="(min-width: 1024px) 80vw, 90vw"
              className="object-cover"
              priority={false}
            />
          </div>

          <h2 className="mt-10 text-2xl md:text-3xl font-extrabold rule-gold">Meet some of our practitioners</h2>
          <p className="mt-4 max-w-2xl text-ink-soft">A few of the rongoā practitioners in our growing rōpū who have shared their profiles with consent — alongside our wider team of kaimahi, kaumātua taumata and practitioners in training. Full biographies and availability appear on their individual pages.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {practitioners.map((p) => (
              <div key={p.name} className="card p-6 bg-white">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-kawakawa-soft text-kawakawa font-heading font-bold">
                    {p.name.split(" ").slice(0, 2).map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="font-bold">{p.name}</div>
                    <div className="text-xs text-gold-dark font-semibold">{p.hapu}</div>
                  </div>
                </div>
                <p className="mt-4 text-sm text-ink-soft leading-relaxed">
                  <span className="font-semibold text-ink">Qualifications: </span>{p.quals}
                </p>
                <p className="mt-3 text-sm text-ink-soft leading-relaxed">{p.intro}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A day in the whare — community photo */}
      <section className="container-page py-14">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-line shadow-lg">
          <Image
            src="/imported/clinic-event-2.jpg"
            alt="A day at the Whare — community and kaimahi together"
            fill
            sizes="(min-width: 1024px) 80vw, 90vw"
            className="object-cover"
          />
        </div>
        <p className="mt-4 text-center text-sm text-ink-soft italic">A day at the Whare — community and kaimahi together.</p>
      </section>
    </>
  );
}
