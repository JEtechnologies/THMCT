import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { HeartHandshake, Users, Sparkles, Clock, Handshake } from "lucide-react";

export const metadata = { title: "Volunteer — Ngā Mahi Tuao" };

const reasons = [
  { icon: <HeartHandshake />, title: "Purpose with impact", body: "Be part of a kaupapa that supports holistic Māori healing, cultural identity and stronger communities across Te Tai Tokerau." },
  { icon: <Sparkles />, title: "Learning that matters", body: "Grow your understanding of Rongoā Māori, event delivery, community outreach and tikanga-based service." },
  { icon: <Users />, title: "Connection with people", body: "Meet others who share your values — kaimahi, healers, students and community members." },
  { icon: <Handshake />, title: "A way to give back", body: "Support the whenua, serve your community, and contribute to something bigger than yourself." },
  { icon: <Clock />, title: "Flexible options", body: "Volunteer at our venues, online, or at community events — whatever works for you." },
];

export default function VolunteerPage() {
  return (
    <>
      <PageHero
        eyebrow="Ngā Mahi Tuao"
        title="Volunteer with us — make a meaningful impact."
        subtitle="“Whether you have skills to share, a passion for the environment, or simply a willingness to help — there's a place for you in our kaupapa.”"
        crumbs={[{ label: "Home", href: "/" }, { label: "Volunteer" }]}
      />
      <section className="container-page py-14 md:py-20 max-w-4xl">
        <p className="prose-serif text-lg text-ink-soft leading-relaxed">
          THMCT is dedicated to strengthening the wellbeing of whānau through kaupapa approaches to healing, learning and cultural connection. Our team includes everyone — from cultural practitioners and dedicated kaimahi to our cleaners, gardeners and those behind the scenes. We are especially grateful for our kuia and kaumātua taumata, who each play a vital role in guiding and upholding our kaupapa with integrity, wisdom and care.
        </p>

        <h2 className="mt-12 text-2xl font-extrabold rule-gold">Why volunteer with us?</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {reasons.map((r) => (
            <div key={r.title} className="card p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-kawakawa-soft text-kawakawa">{r.icon}</span>
                <div className="font-bold text-kawakawa">{r.title}</div>
              </div>
              <p className="mt-3 text-sm text-ink-soft leading-relaxed">{r.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 rounded-2xl bg-kawakawa text-cream text-center">
          <h2 className="text-2xl font-extrabold text-gold-lighter">Join us today</h2>
          <p className="mt-3 text-cream/85">Sign up to volunteer and be part of our journey to protect and share the gift of rongoā Māori.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/volunteer/register" className="btn btn-gold">Apply to volunteer</Link>
            <Link href="/contact" className="btn btn-outline border-white/30 text-cream hover:bg-white/10">Have questions? Contact us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
