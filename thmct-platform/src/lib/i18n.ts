/**
 * Language switching for the public site.
 *
 * The site is written in New Zealand English with te reo Māori woven through it —
 * that is THMCT's house style. The switcher lets a visitor choose which language
 * leads in the navigation and section labels:
 *
 *   "en" — plain English leads (About Us, Volunteer …). This is the default.
 *   "mi" — te reo Māori leads (Ko Wai Mātou, Ngā Mahi Tuao …).
 *
 * Only te reo terms confirmed in THMCT's own materials are used here. Per the
 * Trust's brand guidelines we do not machine-translate — any new te reo must come
 * from a reputable source, so untranslated strings deliberately fall back to English.
 */

export const LOCALES = ["mi", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "thmct_lang";

export const LOCALE_LABEL: Record<Locale, string> = {
  mi: "Te Reo Māori",
  en: "English",
};

/** Short label for the switcher chip. */
export const LOCALE_SHORT: Record<Locale, string> = {
  mi: "MI",
  en: "EN",
};

export function isLocale(v: string | undefined | null): v is Locale {
  return v === "mi" || v === "en";
}

/**
 * A string pair. `mi` is optional — where the Trust has no confirmed te reo term
 * we show the English in both modes rather than inventing a translation.
 */
type Pair = { en: string; mi?: string };

const t = (en: string, mi?: string): Pair => ({ en, mi });

export const dict = {
  // ── Navigation ──────────────────────────────────────────────
  nav: {
    home: t("Home", "Kāinga"),
    about: t("About Us", "Ko Wai Mātou"),
    aboutKoWai: t("Ko Wai Mātou"),
    purpose: t("Our Purpose", "Tā Mātou Kaupapa"),
    values: t("Our Values", "O Mātou Uara"),
    vision: t("Our Vision", "Tā Mātou Moemoeā"),
    people: t("Our People", "Ngā Tāngata"),
    leadership: t("Teresa / Leadership", "Ngā Kaiārahi"),
    kotahi: t("Kotahi — Unity in the Community"),

    whare: t("Whare o Rongoā"),
    practitioners: t("Practitioners", "Ngā Kaimahi"),
    locations: t("Locations", "Ngā Wāhi"),
    services: t("Services & Programs", "Ā Mātou Ratonga"),
    servicesShort: t("Services", "Ratonga"),
    book: t("Book Appointment", "Tono Wā"),

    rongoa: t("Rongoā Māori"),
    hauora: t("Hauora Health", "Hauora"),
    matauranga: t("Mātauranga Māori"),
    tapoi: t("Tāpoi Wairua"),

    volunteer: t("Volunteer", "Ngā Mahi Tuao"),
    volunteerShort: t("Volunteer", "Mahi Tuao"),

    community: t("Community Impact", "Ngā Kaupapa Hāpai Hapori"),
    communityShort: t("Community", "Hāpai Hapori"),
    partners: t("Partners in Progress", "Kaupapa Hoa Mahi"),
    charitable: t("Charitable Initiatives", "Ngā Kaupapa Atawhai"),
    impact: t("THMCT Community Impact", "Kaupapa Hāpai Hapori"),
    caseStudies: t("Case Studies"),
    catalyst: t("Catalyst for Change", "Kaiārahi Mō te Panonitanga"),
    sponsorships: t("Visionary Sponsorships", "Tautoko Matakite"),

    panui: t("News", "Pānui"),
    panuiFull: t("Pānui / News"),
    contact: t("Contact", "Whakapā Mai"),
  },

  // ── Header / footer actions ─────────────────────────────────
  ui: {
    bookNow: t("Book Now", "Tono Wā"),
    bookAppointment: t("Book an Appointment", "Tono Wā Haumanu"),
    login: t("Login", "Takiuru"),
    signOut: t("Sign out", "Takiputa"),
    openMenu: t("Open menu"),
    closeMenu: t("Close menu"),
    language: t("Language", "Reo"),
    explore: t("Explore", "Tirotiro"),
    ourWhare: t("Our Whare", "Ō Mātou Whare"),
    contactHeading: t("Contact", "Whakapā Mai"),
    privacy: t("Privacy Policy"),
    terms: t("Terms & Conditions"),
    myAccount: t("My THMCT account", "Tāku pūkete THMCT"),
    staffLogin: t("Patient / Staff Login", "Takiuru — Tūroro / Kaimahi"),
    generalEnquiries: t("General enquiries", "Pātai whānui"),
    bookings: t("Bookings", "Ngā tono wā"),

    // Common UI actions
    save: t("Save", "Tiakina"),
    cancel: t("Cancel", "Whakakore"),
    close: t("Close", "Kati"),
    continueBtn: t("Continue", "Haere tonu"),
    back: t("Back", "Hoki"),
    next: t("Next", "Muri"),
    submit: t("Submit", "Tukuna"),
    search: t("Search", "Rapua"),
    upload: t("Upload", "Tukuna atu"),
    download: t("Download", "Tiki"),
    delete: t("Delete", "Muku"),
    edit: t("Edit", "Whakatika"),
    yes: t("Yes", "Āe"),
    no: t("No", "Kāo"),
    loading: t("Loading", "E uta ana"),

    // Statuses
    active: t("Active", "Kaha"),
    inactive: t("Inactive", "Kāore i te kaha"),
    pending: t("Pending", "E tatari ana"),
    confirmed: t("Confirmed", "Kua whakaūa"),
    completed: t("Completed", "Kua oti"),
    cancelled: t("Cancelled", "Kua whakakorea"),

    // Common labels
    date: t("Date", "Rā"),
    time: t("Time", "Wā"),
    name: t("Name", "Ingoa"),
    email: t("Email", "Īmēra"),
    phone: t("Phone", "Waea"),
    address: t("Address", "Wāhi noho"),
    status: t("Status", "Tūnga"),
    notes: t("Notes", "Ngā tuhinga"),

    // People / places
    patient: t("Patient", "Tūroro"),
    patients: t("Patients", "Ngā tūroro"),
    doctor: t("Doctor", "Rata"),
    practitioner: t("Practitioner", "Kaimahi"),
    practitioners: t("Practitioners", "Ngā kaimahi"),
    location: t("Location", "Wāhi"),
    clinic: t("Clinic", "Whare hauora"),
    whanau: t("Family", "Whānau"),
    community: t("Community", "Hapori"),

    // Portal / clinical
    dashboard: t("Dashboard", "Papatohu"),
    appointment: t("Appointment", "Tono wā"),
    appointments: t("Appointments", "Ngā tono wā"),
    treatment: t("Treatment", "Rongoā"),
    treatmentHistory: t("Treatment history", "Hītori haumanu"),
    documents: t("Documents", "Ngā tuhinga"),
    reports: t("Reports", "Ngā pūrongo"),
    myProfile: t("My profile", "Tāku pūkete"),

    // Booking flow
    whereClinic: t("Where would you like to be seen?", "Kei hea koe hiahia kite ai?"),
    whichService: t("Which service?", "He aha te ratonga?"),
    chooseTime: t("Choose a time", "Kōwhiria he wā"),
  },
} as const;

/** Resolve a pair for the active locale, falling back to English. */
export function tr(pair: Pair, locale: Locale): string {
  return locale === "mi" ? pair.mi ?? pair.en : pair.en;
}
