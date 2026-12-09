/* eslint-disable no-console */
import { PrismaClient, AppointmentStatus, TreatmentStatus, CarePlanStatus, ClaimStatus, InvoiceStatus, InsuranceCompanyStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function upsertUser(
  email: string,
  password: string,
  role: "SUPER_ADMIN" | "ADMIN" | "PRACTITIONER" | "PATIENT" | "INSURANCE" | "LABORATORY",
) {
  const passwordHash = await bcrypt.hash(password, 10);
  return prisma.user.upsert({
    where: { email },
    update: { passwordHash, role, isActive: true, emailVerifiedAt: new Date() },
    create: { email, passwordHash, role, isActive: true, emailVerifiedAt: new Date() },
  });
}

async function main() {
  console.log("🌱 Seeding THMCT demo data…");

  // System settings (single row keyed "global")
  await prisma.systemSettings.upsert({
    where: { id: "global" },
    update: {},
    create: {
      id: "global",
      orgName: "Te Houtaewa Māori Charitable Trust",
      tagline: "Strengthening lives through care, wisdom, and culture — rooted locally, reaching globally.",
      contactPhone: "022 155 4327",
      contactPhoneHref: "tel:+64221554327",
      contactGeneralEmail: "info@thmct.org.nz",
      contactBookingsEmail: "bookings@thmct.co.nz",
    },
  });

  // ── Locations ──
  const kaitaia = await prisma.location.upsert({
    where: { slug: "kaitaia" },
    update: {},
    create: {
      slug: "kaitaia", name: "Kaitaia — Whare o Rongoā", address: "29 Redan Road, Kaitaia",
      suburb: "Kaitaia Hospital", isClinic: true,
      parkingInfo: "On-site parking available.", accessInfo: "Wheelchair accessible.",
      hours: { create: [
        { dayLabel: "Monday – Thursday", timeLabel: "9:00 a.m. – 7:00 p.m." },
        { dayLabel: "Friday", timeLabel: "1:00 – 5:00 p.m." },
      ] },
    },
  });
  const whangarei = await prisma.location.upsert({
    where: { slug: "whangarei" },
    update: {},
    create: {
      slug: "whangarei", name: "Whangārei — Whare o Rongoā", address: "29 Norfolk Street, Whangārei",
      suburb: "Regent", isClinic: true,
      hours: { create: [{ dayLabel: "Tuesday – Thursday", timeLabel: "9:00 a.m. – 3:30 p.m." }] },
    },
  });
  const cableBay = await prisma.location.upsert({
    where: { slug: "cable-bay" },
    update: {},
    create: {
      slug: "cable-bay", name: "Cable Bay Clinic", address: "6 Powells Road, Cable Bay", isClinic: true,
    },
  });

  // ── Services ──
  const svcData = [
    { slug: "mirimiri", name: "Mirimiri", nameEn: "Culturally guided bodywork", category: "rongoa",
      description: "Gentle therapeutic massage to release stress, tension and emotional trauma.",
      durationMin: 60, price: 90, bookingType: "private" },
    { slug: "romiromi", name: "Romiromi", nameEn: "Deep tissue healing", category: "rongoa",
      description: "Deeper mirimiri focused on long-held pain and wairua blockages.",
      durationMin: 75, price: 110, bookingType: "private" },
    { slug: "rongoa-rakau", name: "Rongoā Rākau", nameEn: "Plant medicine", category: "rongoa",
      description: "Natural herbal remedies from native plants.",
      durationMin: 45, price: 70, bookingType: "koha" },
    { slug: "wairua-karakia", name: "Wairua Healing & Karakia", nameEn: "Spiritual wellness", category: "rongoa",
      description: "Karakia, space clearing and healing of wairua.",
      durationMin: 60, price: 0, bookingType: "koha" },
    { slug: "acc-rongoa", name: "ACC — Rongoā Māori", nameEn: "ACC funded session", category: "hauora",
      description: "ACC-funded Rongoā Māori session (VBC205).",
      durationMin: 60, price: 0, bookingType: "acc" },
  ];
  const services: Record<string, string> = {};
  for (const s of svcData) {
    const service = await prisma.service.upsert({ where: { slug: s.slug }, update: s, create: s });
    services[s.slug] = service.id;
  }

  // ── Users + Practitioners ──
  const teresaUser = await upsertUser("teresa@thmct.co.nz", "practitioner123", "PRACTITIONER");
  const teresa = await prisma.practitioner.upsert({
    where: { userId: teresaUser.id },
    update: {},
    create: {
      userId: teresaUser.id, firstName: "Ngaire Teresa", lastName: "Hart", displayName: "Teresa Hart",
      hapuIwi: "Ngāpuhi", qualifications: "CEO; Clinical Liaison; Rongoā Māori practitioner",
      bio: "Executive Chair and founder — carrying forward the clinical and cultural leadership built through Paepae Matua.",
      publicConsent: true, isActive: true,
    },
  });
  const estaUser = await upsertUser("esta@thmct.co.nz", "practitioner123", "PRACTITIONER");
  const esta = await prisma.practitioner.upsert({
    where: { userId: estaUser.id },
    update: {},
    create: {
      userId: estaUser.id, firstName: "Whaea Esta", lastName: "Proctor", displayName: "Whaea Esta Proctor",
      hapuIwi: "THMCT Whare Rongoā", qualifications: "Mirimiri Kaitiaki",
      bio: "Offers Mirimiri grounded in tikanga Māori and guided by Tika, Pono and Aroha.",
      publicConsent: true, isActive: true,
    },
  });
  const karrynUser = await upsertUser("karryn@thmct.co.nz", "practitioner123", "PRACTITIONER");
  const karryn = await prisma.practitioner.upsert({
    where: { userId: karrynUser.id },
    update: {},
    create: {
      userId: karrynUser.id, firstName: "Karryn", lastName: "Williams", displayName: "Karryn Williams",
      hapuIwi: "Te Āti Haunui-a-Pāpārangi", qualifications: "Contact Care Flinchlock Release",
      bio: "Supports whānau in finding balance across body, mind and spirit through rongoā Māori.",
      publicConsent: true, isActive: true,
    },
  });

  // Practitioner ↔ service ↔ location links
  const linkPS = (pid: string, sid: string) =>
    prisma.practitionerService.upsert({
      where: { practitionerId_serviceId: { practitionerId: pid, serviceId: sid } },
      update: {}, create: { practitionerId: pid, serviceId: sid },
    });
  const linkPL = (pid: string, lid: string) =>
    prisma.practitionerLocation.upsert({
      where: { practitionerId_locationId: { practitionerId: pid, locationId: lid } },
      update: {}, create: { practitionerId: pid, locationId: lid },
    });

  for (const s of Object.values(services)) {
    await linkPS(teresa.id, s); await linkPS(esta.id, s); await linkPS(karryn.id, s);
  }
  await linkPL(teresa.id, cableBay.id); await linkPL(teresa.id, kaitaia.id);
  await linkPL(esta.id, kaitaia.id);
  await linkPL(karryn.id, cableBay.id); await linkPL(karryn.id, whangarei.id);

  // Simple availability (Mon–Fri, 9:00–17:00 at their primary location)
  const addAvail = async (pid: string, lid: string) => {
    for (let d = 1; d <= 5; d++) {
      const existing = await prisma.availability.findFirst({
        where: { practitionerId: pid, locationId: lid, weekday: d, isRecurring: true },
      });
      if (!existing) {
        await prisma.availability.create({
          data: { practitionerId: pid, locationId: lid, weekday: d, startMinutes: 9 * 60, endMinutes: 17 * 60, isRecurring: true },
        });
      }
    }
  };
  await addAvail(teresa.id, cableBay.id);
  await addAvail(esta.id, kaitaia.id);
  await addAvail(karryn.id, whangarei.id);

  // ── Admin ──
  await upsertUser("admin@thmct.co.nz", "admin123", "ADMIN");
  await upsertUser("superadmin@thmct.co.nz", "super123", "SUPER_ADMIN");

  // ── Insurance company + insurance user ──
  const insCo = await prisma.insuranceCompany.upsert({
    where: { code: "THM-I-001" },
    update: {},
    create: {
      name: "Southern Cross Health Society (demo)", code: "THM-I-001",
      contactPerson: "Sam Mitchell", email: "claims@southerncross-demo.co.nz",
      phone: "0800 800 181", coverageCategories: "General consultations, rongoā, therapies",
      status: InsuranceCompanyStatus.ACTIVE,
    },
  });
  const insUser = await upsertUser("insurance@southerncross-demo.co.nz", "insurance123", "INSURANCE");
  await prisma.insuranceMember.upsert({
    where: { userId: insUser.id },
    update: {},
    create: {
      userId: insUser.id, insuranceCompanyId: insCo.id,
      firstName: "Sam", lastName: "Mitchell", jobTitle: "Claims Reviewer",
    },
  });

  // ── Laboratory + laboratory user ──
  const lab = await prisma.laboratory.upsert({
    where: { code: "THM-L-001" },
    update: {},
    create: {
      code: "THM-L-001",
      name: "Northland Community Pathology (demo)",
      contactEmail: "reports@ncp-demo.co.nz",
      contactPhone: "09 400 0000",
      address: "12 Bank Street, Whangārei",
      isActive: true,
    },
  });
  const labUser = await upsertUser("lab@ncp-demo.co.nz", "lab123", "LABORATORY");
  await prisma.laboratoryMember.upsert({
    where: { userId: labUser.id },
    update: {},
    create: {
      userId: labUser.id,
      laboratoryId: lab.id,
      firstName: "Ana",
      lastName: "Kingi",
      jobTitle: "Report Coordinator",
    },
  });

  // ── Patient (demo) ──
  const pUser = await upsertUser("patient@example.com", "patient123", "PATIENT");
  const patient = await prisma.patient.upsert({
    where: { userId: pUser.id },
    update: {},
    create: {
      userId: pUser.id, patientCode: "THM-P-000001",
      firstName: "Aroha", lastName: "Ngata", preferredName: "Aroha",
      dob: new Date("1985-05-14"), gender: "Female",
      phone: "021 555 0100", address: "12 Beach Road", suburb: "Ahipara", city: "Kaitaia", postcode: "0481",
      emergencyName: "Rewi Ngata", emergencyPhone: "021 555 0101", whanauContact: "Rewi (partner)",
      preferredLocationId: kaitaia.id, preferredPractitionerId: esta.id,
    },
  });
  // Second patient
  const p2User = await upsertUser("patient2@example.com", "patient123", "PATIENT");
  await prisma.patient.upsert({
    where: { userId: p2User.id },
    update: {},
    create: {
      userId: p2User.id, patientCode: "THM-P-000002",
      firstName: "Manaia", lastName: "Whitiora", dob: new Date("1990-11-02"),
      phone: "021 555 0200", city: "Whangārei",
      preferredLocationId: whangarei.id, preferredPractitionerId: karryn.id,
    },
  });

  await prisma.allergy.deleteMany({ where: { patientId: patient.id } });
  await prisma.allergy.createMany({
    data: [
      { patientId: patient.id, name: "Penicillin", reaction: "Rash", severity: "moderate" },
      { patientId: patient.id, name: "Pollen", severity: "mild" },
    ],
  });
  await prisma.medication.deleteMany({ where: { patientId: patient.id } });
  await prisma.medication.create({
    data: { patientId: patient.id, name: "Vitamin D", dose: "1000 IU", frequency: "Daily" },
  });

  // History entries
  await prisma.patientHistoryEntry.deleteMany({ where: { patientId: patient.id } });
  await prisma.patientHistoryEntry.createMany({
    data: [
      { patientId: patient.id, type: "registration", title: "Registered with THMCT", body: "Self-registered via website.", occurredAt: new Date("2024-03-12") },
      { patientId: patient.id, type: "assessment",   title: "Initial assessment", body: "Presenting with lower back tension and disrupted sleep.", occurredAt: new Date("2024-03-19") },
      { patientId: patient.id, type: "referral",     title: "GP referral received", body: "Referred from Dr Wallace for musculoskeletal support.", occurredAt: new Date("2024-04-01") },
    ],
  });

  // Patient insurance policy
  const pIns = await prisma.patientInsurance.upsert({
    where: { id: "seed-pi-1" },
    update: {},
    create: {
      id: "seed-pi-1", patientId: patient.id, insuranceCompanyId: insCo.id,
      policyNumber: "SC-9982271", memberNumber: "M-014522", policyHolder: "Aroha Ngata",
      relationship: "self", coverageType: "Regular Care", startDate: new Date("2024-01-01"),
      expiryDate: new Date("2027-01-01"), consent: true,
    },
  });

  // Past appointment + treatment + invoice + claim (fully linked)
  const past = new Date(); past.setDate(past.getDate() - 21); past.setHours(10, 0, 0, 0);
  const pastEnd = new Date(past.getTime() + 60 * 60 * 1000);
  const apptPast = await prisma.appointment.upsert({
    where: { code: "THM-A-000001" },
    update: {},
    create: {
      code: "THM-A-000001", patientId: patient.id, practitionerId: esta.id,
      locationId: kaitaia.id, serviceId: services["mirimiri"],
      startAt: past, endAt: pastEnd, status: AppointmentStatus.COMPLETED,
      reason: "Lower back tension", bookingType: "private", patientInsuranceId: pIns.id,
    },
  });
  await prisma.treatment.upsert({
    where: { appointmentId: apptPast.id },
    update: {},
    create: {
      appointmentId: apptPast.id, patientId: patient.id, practitionerId: esta.id,
      reason: "Lower back tension", assessment: "Muscle tightness across lumbar area; wairua low.",
      observations: "Tension bilateral; mild scoliosis noted.", treatmentGiven: "Mirimiri with karakia opening/closing; kawakawa balm applied.",
      durationMin: 60, patientResponse: "Relief reported; sleep expected to improve.",
      followUpRequired: true, nextAppointment: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      status: TreatmentStatus.COMPLETED, consentConfirmed: true,
    },
  });
  const inv1 = await prisma.invoice.upsert({
    where: { number: "INV-000001" },
    update: {},
    create: {
      number: "INV-000001", patientId: patient.id, appointmentId: apptPast.id,
      amount: 90, discount: 0, insuranceCovered: 60, patientContribution: 30, tax: 0, total: 90,
      status: InvoiceStatus.PAID, issuedAt: pastEnd, dueAt: new Date(pastEnd.getTime() + 14 * 24 * 60 * 60 * 1000),
      items: { create: [{ description: "Mirimiri (60 min)", quantity: 1, unitPrice: 90, amount: 90 }] },
      payments: { create: [{ amount: 30, method: "online", provider: "stripe-demo", status: "succeeded" }] },
    },
  });
  await prisma.insuranceClaim.upsert({
    where: { code: "CLM-000001" },
    update: {},
    create: {
      code: "CLM-000001", patientId: patient.id, insuranceCompanyId: insCo.id, patientInsuranceId: pIns.id,
      invoiceId: inv1.id, amountRequested: 60, amountApproved: 60, patientContribution: 30,
      status: ClaimStatus.APPROVED, submittedAt: pastEnd, decidedAt: new Date(pastEnd.getTime() + 3 * 24 * 60 * 60 * 1000),
      decisionNotes: "Approved for Rongoā Māori under wellness benefit.",
      items: { create: [{ description: "Mirimiri (60 min)", amount: 60, approvedAmount: 60 }] },
    },
  });

  // Upcoming appointment (confirmed)
  const upcoming = new Date(); upcoming.setDate(upcoming.getDate() + 3); upcoming.setHours(11, 0, 0, 0);
  await prisma.appointment.upsert({
    where: { code: "THM-A-000002" },
    update: {},
    create: {
      code: "THM-A-000002", patientId: patient.id, practitionerId: esta.id,
      locationId: kaitaia.id, serviceId: services["mirimiri"],
      startAt: upcoming, endAt: new Date(upcoming.getTime() + 60 * 60 * 1000),
      status: AppointmentStatus.CONFIRMED,
      reason: "Follow-up mirimiri", bookingType: "private", patientInsuranceId: pIns.id,
    },
  });

  // Care plan
  await prisma.carePlan.upsert({
    where: { id: "seed-cp-1" },
    update: {},
    create: {
      id: "seed-cp-1", patientId: patient.id, practitionerId: esta.id,
      title: "Rongoā programme — lower-back recovery",
      goals: "Reduce lower-back tension; restore restful sleep; strengthen mauri.",
      objectives: "Weekly mirimiri for 4 weeks, kawakawa balm daily, karakia routine at night.",
      recommendedServices: "Mirimiri; Rongoā rākau",
      frequency: "Weekly for 4 weeks, then monthly review.",
      startDate: past, reviewDate: new Date(past.getTime() + 28 * 24 * 60 * 60 * 1000),
      status: CarePlanStatus.ACTIVE,
    },
  });

  console.log("✅ Seed complete.\n\nDemo logins:");
  console.log("  Admin        → admin@thmct.co.nz / admin123");
  console.log("  Super Admin  → superadmin@thmct.co.nz / super123");
  console.log("  Practitioner → teresa@thmct.co.nz / practitioner123");
  console.log("               → esta@thmct.co.nz / practitioner123");
  console.log("               → karryn@thmct.co.nz / practitioner123");
  console.log("  Patient      → patient@example.com / patient123");
  console.log("               → patient2@example.com / patient123");
  console.log("  Insurance    → insurance@southerncross-demo.co.nz / insurance123");
  console.log("  Laboratory   → lab@ncp-demo.co.nz / lab123");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
