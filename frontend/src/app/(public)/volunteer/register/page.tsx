import { PageHero } from "@/components/site/PageHero";
import { VolunteerForm } from "./VolunteerForm";

export const metadata = { title: "Volunteer application" };

export default function VolunteerRegisterPage() {
  return (
    <>
      <PageHero
        eyebrow="Ngā Mahi Tuao"
        title="Volunteer application"
        subtitle="Complete this short form to apply as a THMCT volunteer."
        crumbs={[{ label: "Home", href: "/" }, { label: "Volunteer", href: "/volunteer" }, { label: "Apply" }]}
      />
      <section className="container-page py-14 md:py-20 max-w-2xl">
        <VolunteerForm defaults={null} signedInAs={null} />
      </section>
    </>
  );
}
