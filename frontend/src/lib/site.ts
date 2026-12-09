/**
 * THMCT — central site content & configuration (single source of truth).
 *
 * These are the APPROVED values from the Master Build Prompt (latest decisions).
 * The public website reads everything from here so nothing is hardcoded per-page.
 * Later, the Admin CMS + `contact_settings` / `website_content` DB tables seed
 * from this file, so editing content in one place stays possible.
 *
 * Spelling/macrons are locked: "Tāpoi" (never "Taipo"), "Te Houtaewa", Whangārei, etc.
 */

export const org = {
  name: "Te Houtaewa Māori Charitable Trust",
  shortName: "THMCT",
  altName: "THMCT & Associates",
  tagline:
    "Strengthening lives through care, wisdom, and culture — rooted locally, reaching globally.",
  principle: "Kotahi — Unity in the Community",
  identity: "Black & Gold — where Black anchors and Gold illuminates.",
  whakatauki: { mi: "He waka eke noa", en: "We are all in this together" },
  heroBlurb:
    "Te Houtaewa Māori Charitable Trust empowers communities through holistic, culturally rooted services — enhancing wellbeing, preserving heritage, and strengthening kotahitanga.",
  purpose:
    "For the people, from the heart. We serve whānau and communities with a commitment to unity, restoration, and transformation through the three pou of Hauora, Mātauranga and Tāpoi.",
} as const;

/**
 * The Trust's source documents carry two sets of contact details. Both are kept,
 * each shown where it belongs:
 *
 *   • `contact`     — Version B, the website-footer set. Used for site chrome
 *                     (header, footer, booking and support pages).
 *   • `contactPage` — Version A, the contact-details file set. Used on /contact.
 */

/** Version B — website footer set. */
export const contact = {
  generalEmail: "info@thmct.org.nz",
  bookingsEmail: "bookings@thmct.co.nz",
  phone: "022 155 4327",
  phoneHref: "tel:+64221554327",
} as const;

/** Version A — contact-details file set, shown on the Contact page. */
export const contactPage = {
  generalEmail: "info@thmct.org.nz",
  bookingsEmail: "bookings@thmct.org.nz",
  phone: "0800 4 84628",
  phoneHref: "tel:0800484628",
  altPhone: "09 220 2434",
  altPhoneHref: "tel:+6492202434",
} as const;

export type Location = {
  slug: string;
  name: string;
  address: string;
  suburb?: string;
  isClinic: boolean;
  hours?: { day: string; time: string }[];
  afterHours?: boolean;
  /** Which rohe (region) the whare serves — used to group the Locations page. */
  region?: "northland" | "auckland";
  /** Care arranged on request rather than by set clinic hours (e.g. our emerging Tāmaki Makaurau presence). */
  byAppointment?: boolean;
  /** Optional short note shown under the address (e.g. how to arrange care). */
  note?: string;
};

/**
 * Google Maps URLs for a whare or clinic address.
 *
 *   • `mapsSearchUrl`     — opens the location on the map (shows where it is).
 *   • `mapsDirectionsUrl` — opens Maps with this address pre-filled as the
 *                            destination, so the visitor's own location becomes
 *                            the start and Maps shows the best path from wherever
 *                            they are.
 *
 * Used by the footer, /locations, /whare-o-rongoa, /contact and the booking
 * wizard — one helper so every "Get directions" link behaves the same.
 */
export function mapsSearchUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
export function mapsDirectionsUrl(query: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

/**
 * Where THMCT is present. Our roots are in Te Tai Tokerau (Northland) and our
 * reach now extends into Tāmaki Makaurau (Auckland) — from Cape Reinga in the far
 * north to Bombay (Ngā Pūhinui) in the south. See `reach` below.
 */
export const locations: Location[] = [
  {
    slug: "main-office",
    name: "Main Office",
    address: "6 Powells Road, Cable Bay 0420",
    isClinic: false,
    region: "northland",
  },
  {
    slug: "kaitaia",
    name: "Kaitaia — Whare o Rongoā",
    address: "29 Redan Road, Kaitaia",
    suburb: "Kaitaia Hospital",
    isClinic: true,
    region: "northland",
    hours: [
      { day: "Monday – Thursday", time: "9:00 a.m. – 7:00 p.m." },
      { day: "Friday", time: "1:00 – 5:00 p.m." },
    ],
    afterHours: true,
  },
  {
    slug: "whangarei",
    name: "Whangārei — Whare o Rongoā",
    address: "29 Norfolk Street, Whangārei",
    suburb: "Regent",
    isClinic: true,
    region: "northland",
    hours: [{ day: "Tuesday – Thursday", time: "9:00 a.m. – 3:30 p.m." }],
    afterHours: true,
  },
  {
    slug: "cable-bay",
    name: "Cable Bay Clinic",
    address: "6 Powells Road, Cable Bay",
    isClinic: true,
    region: "northland",
    afterHours: true,
  },
  {
    slug: "auckland",
    name: "Tāmaki Makaurau — Whare o Rongoā",
    address: "South Auckland to Bombay (Ngā Pūhinui) — by appointment",
    suburb: "Led from South Auckland",
    isClinic: true,
    region: "auckland",
    byAppointment: true,
    afterHours: true,
    note: "Our newest whare. Rongoā Māori is delivered across Tāmaki Makaurau by our South Auckland project lead, in partnership with local marae. Contact us to arrange care.",
  },
];

/**
 * Version A locations — the contact-details file set, shown on the Contact page.
 * Differs from the footer set above in the Whangārei street number and the
 * Kaitaia clinic hours.
 */
export const contactPageLocations: Location[] = [
  {
    slug: "main-office",
    name: "Main Office",
    address: "6 Powells Road, Cable Bay 0420",
    isClinic: false,
  },
  {
    slug: "kaitaia",
    name: "Whare o Rongoā — Kaitaia",
    address: "29 Redan Road, Kaitaia",
    suburb: "Kaitaia Hospital",
    isClinic: true,
    hours: [{ day: "Monday – Thursday", time: "9:00 a.m. – 3:30 p.m." }],
    afterHours: true,
  },
  {
    slug: "whangarei",
    name: "Whare o Rongoā — Whangārei",
    address: "27 Norfolk Street, Whangārei",
    suburb: "Regent",
    isClinic: true,
    hours: [{ day: "Tuesday – Thursday", time: "9:00 a.m. – 3:30 p.m." }],
    afterHours: true,
  },
];

/**
 * Geographic reach. THMCT began in Te Hiku o Te Ika and now serves whānau across
 * both Northland and Auckland — "from Cape Reinga to Bombay (Ngā Pūhinui)".
 */
export const reach = {
  statement:
    "Present across Northland and Auckland — from Cape Reinga in the far north to Bombay (Ngā Pūhinui) in South Auckland.",
  short: "Cape Reinga to Bombay",
  regions: [
    {
      key: "northland",
      name: "Te Tai Tokerau — Northland",
      blurb:
        "Our home. Three Whare o Rongoā and mobile outreach serve whānau from Cape Reinga across Te Hiku o Te Ika.",
    },
    {
      key: "auckland",
      name: "Tāmaki Makaurau — Auckland",
      blurb:
        "Our growing reach. Rongoā Māori delivered across Auckland to Bombay (Ngā Pūhinui), led by our South Auckland project lead alongside local marae.",
    },
  ],
} as const;

/**
 * How THMCT positions its mahi: rooted in the community, connected nationally,
 * and sharing mātauranga on the world stage.
 */
export const positioning = [
  {
    key: "local",
    title: "Lead locally",
    blurb:
      "Whānau-led, tikanga-based care delivered through our Whare o Rongoā and marae partners across Te Tai Tokerau and Tāmaki Makaurau.",
  },
  {
    key: "national",
    title: "Partnership nationally",
    blurb:
      "Working alongside ACC, Health New Zealand — Te Whatu Ora, Te Wānanga o Aotearoa and our funders to embed rongoā Māori in Aotearoa's health system.",
  },
  {
    key: "global",
    title: "Participate globally",
    blurb:
      "Sharing mātauranga Māori healing through He Ao Kotahi — uniting Indigenous and ancestral cultures under one shared flame.",
  },
] as const;

/**
 * The marae partnership model. Marae are not a venue to us — they are partners.
 * They introduce our services into their communities and bring whānau together.
 */
export const maraePartnership = {
  heading: "Ngā Marae — our community partners",
  lead: "Marae are our partners.",
  blurb:
    "They introduce our rongoā services into their communities, host marae-based wānanga, and bring whānau together. Grounded in the Marae Model developed through Ngāpuhi Nui Tonu mō Rongoā, our mahi begins and belongs on the marae — where manaakitanga, whanaungatanga and kotahitanga are lived every day.",
  points: [
    "Marae open the door — introducing rongoā Māori to their whānau and hapori.",
    "Wānanga, karakia and healing sessions are hosted on the marae, on their terms.",
    "Kotahitanga — unity in the community — is strengthened each time whānau gather.",
  ],
} as const;

export type Pou = { key: string; name: string; en: string; blurb: string };

/** The three pou — Tāpoi, never "Taipo". */
export const pou: Pou[] = [
  {
    key: "hauora",
    name: "Hauora",
    en: "Holistic health & wellbeing",
    blurb:
      "Balance of tinana (body), wairua (spirit), hinengaro (mind) and whānau (family) — care grounded in tikanga and powered by aroha.",
  },
  {
    key: "matauranga",
    name: "Mātauranga",
    en: "Education grounded in Māori wisdom",
    blurb:
      "Wānanga, workshops and practitioner pathways that pass on rongoā knowledge as taonga tuku iho — a treasure handed down.",
  },
  {
    key: "tapoi",
    name: "Tāpoi",
    en: "Tourism & cultural experiences",
    blurb:
      "Immersive journeys that honour the living traditions of Māori healing and connection to whenua — shared with integrity and aroha.",
  },
];

export type Service = {
  slug: string;
  name: string;
  en?: string;
  description: string;
  bookingTypes?: string[];
  image?: string;
};

/** Rongoā services — Master Build Prompt §9. */
export const services: Service[] = [
  {
    slug: "rongoa-rakau",
    name: "Rongoā Rākau",
    en: "Plant Medicine",
    description:
      "Natural herbal remedies from native plants such as kawakawa, harakeke, koromiko and kumarahou — teas, balms, oils, poultices and washes to support healing and strengthen mauri.",
    image: "/imported/earthsent-range.jpg",
  },
  {
    slug: "mirimiri",
    name: "Mirimiri",
    en: "Culturally guided bodywork",
    description:
      "Gentle therapeutic massage using traditional methods to release stress, tension and emotional trauma; often includes karakia and whakawātea (cleansing).",
    image: "/imported/mirimiri-session.jpg",
  },
  {
    slug: "romiromi",
    name: "Romiromi",
    en: "Deep tissue healing",
    description:
      "A deeper form of mirimiri focused on long-held pain and wairua blockages, working through energy pathways to support spiritual realignment and physical release.",
    image: "/imported/romiromi-back.jpg",
  },
  {
    slug: "wairua-healing-karakia",
    name: "Wairua Healing & Karakia",
    en: "Spiritual wellness",
    description:
      "Karakia (prayer), space clearing and healing of wairua — used in times of grief, heaviness or disconnection to restore spiritual strength and clarity.",
    image: "/imported/karanga-event.jpg",
  },
  {
    slug: "whitiwhiti-korero",
    name: "Whitiwhiti Kōrero",
    en: "Reflective dialogue",
    description:
      "Therapeutic conversation grounded in listening with aroha and wairua.",
    image: "/imported/whare-ceremony.jpeg",
  },
  {
    slug: "tautoko-whanau",
    name: "Tautoko Whānau",
    en: "Whānau support & outreach",
    description:
      "Whole-of-whānau care planning and support through life transitions, illness, grief or recovery.",
    image: "/imported/whanau-gathering.jpg",
  },
  {
    slug: "mobile-outreach",
    name: "Mobile Outreach Clinics",
    description:
      "Home-based and mobile services reaching kaumātua, kuia and isolated whānau.",
    image: "/imported/kaumatua-portrait.jpg",
  },
];

/** Booking / charging models — Master Build Prompt §22. */
export const bookingTypes = [
  { key: "acc", name: "ACC", model: "ACC-funded — $0 to patient", price: 0 },
  { key: "eap", name: "EAP", model: "Employer Assistance Programme (configurable provider)", price: null },
  { key: "koha", name: "Kōhā", model: "Donation-based", price: null },
  { key: "private", name: "Private", model: "Optional fee", price: null },
  { key: "matauranga", name: "Mātauranga / Training", model: "Configurable service", price: null },
] as const;

export type Value = { name: string; meaning: string };

/** The Trust's own wording for its values, as published by THMCT. */
export const values: Value[] = [
  {
    name: "Kaitiakitanga",
    meaning:
      "The responsibility and practices that protect and nurture the mauri — the essence and life force — of people and places. This includes whanaungatanga (meaningful connectedness) and tiaki (caring for people and places).",
  },
  {
    name: "Kotahitanga",
    meaning:
      "Relationship, kinship, sense of family connection — a relationship through shared experiences and working together which provides people with a sense of belonging. Reciprocal relationships.",
  },
  {
    name: "Manaakitanga",
    meaning: "The process of showing respect, generosity and care for others.",
  },
  {
    name: "Aroha",
    meaning:
      "Wellbeing and connection to one's spirituality, beliefs and values; affection, sympathy, charity, compassion, love, empathy.",
  },
  {
    name: "Tika",
    meaning: "To be correct, true, upright, just, fair, accurate, appropriate, lawful, valid.",
  },
  {
    name: "Pono",
    meaning: "To be true, valid, honest, genuine, sincere.",
  },
];

/** Whakataukī used across the Trust's communications. */
export const whakatauki = {
  home: {
    mi: "Nāu te rourou, nāku te rourou, ka ora ai te iwi",
    en: "With your food basket and my food basket, our people will thrive.",
  },
  about: {
    mi: "He aha te mea nui o te Ao? He tangata, he tangata, he tangata.",
    en: "What is the most important thing in the world? It is people, it is people, it is people.",
  },
  matauranga: {
    mi: "Mā te kimi ka kite, mā te kite ka mōhio, mā te mōhio ka mārama",
    en: "Seek and discover. Discover and know. Know and become enlightened.",
  },
} as const;

/** Mission and vision, in the Trust's own words. */
export const missionVision = {
  identity:
    "We are a Kaupapa Māori, not-for-profit education and development Charitable Trust.",
  mission:
    "Our mission is to provide relief, care and support to the vulnerable members of our society.",
  vision:
    "Our vision is to contribute towards transforming Hauora Māori from one of our country's most significant health risks, to one of our most outstanding achievements for the people of Aotearoa New Zealand.",
  kaupapaMaori:
    "Kaupapa Māori is by Māori, for everyone. Our services may be designed specifically for Māori, but they are of value to all whānau in the Northland region who want to improve their quality of life and wellbeing. By weaving the Māori wellness concept Te Whare Tapa Whā into all our mahi, we bring culture, whānau, inclusion and community together to create an empowering experience for you and your whānau.",
} as const;

/** Teresa Hart — leadership profile and pepeha. */
export const leadership = {
  name: "Teresa Hart",
  title: "Executive Chair & Cultural Lead",
  role: "Projects and Programme Lead",
  qualifications:
    "Diploma in Project / Business Management, Teaching, Development for Rongoā Māori, Tourism through Mātauranga.",
  intro: [
    "Ko au te Kaiwhakahaere kei roto i te whare o Te Houtaewa Māori Charitable Trust.",
    "He uri tēnei nō ngā iwi o Muriwhenua.",
    "Kua noa nei te wā e noho ana ki te rohe o Ngāti Kahu, ki Whangaroa.",
  ],
  pepeha: [
    { label: "Ko", value: "Ngatoki-mata-whaorua te waka" },
    { label: "Ko", value: "Nukutawhiti te rangatira" },
    { label: "Ko", value: "Motatau te maunga" },
    { label: "Ko", value: "Hikurangi te awa" },
    { label: "Ko", value: "Te Horo te marae" },
    { label: "Ko", value: "Te Orewai te hapū" },
    { label: "Ko", value: "Ngāti Hine rāua ko Ngāpuhi Nui Tonu ngā iwi" },
    { label: "Ko", value: "Teresa Hart tōku ingoa" },
  ],
} as const;

/** ACC — THMCT is an approved vendor for Rongoā Māori healing. */
export const acc = {
  vendorNumber: "VBC205",
  vendorName: "Te Houtaewa Māori Charitable Trust",
  accPhone: "0800 101 996",
  accEmail: "claims@acc.co.nz",
  intro:
    "Te Houtaewa Māori Charitable Trust is a registered ACC vendor (VBC205) and upholds the Code of Health & Disability Services Consumers' Rights.",
  steps: [
    {
      title: "You must have a covered injury",
      body: "If ACC agrees to provide support for your injury, you can ask them to pay for rongoā Māori as part of your rehabilitation.",
    },
    {
      title: "Request support",
      body: "Ask through the ACC Recovery team member managing your claim, contact ACC directly, or use their online service MyACC. Quote vendor number VBC205.",
    },
    {
      title: "What you need to know",
      body: "ACC will talk with you about how your injury affects you and how rongoā will help you rehabilitate. You do not need a referral from a healthcare professional, though a clinician may support your request. ACC does not refer to specific practitioners — you tell them who you would like to see.",
    },
    {
      title: "Wait for approval",
      body: "Your ACC Recovery team member must approve your request for traditional Māori healing before care can begin.",
    },
    {
      title: "Book an appointment",
      body: "Once ACC has approved your request, book by calling or texting us.",
    },
  ],
} as const;

export type Programme = {
  code: string;
  name: string;
  qualification: string;
  provider: string;
  level: string;
  summary: string;
  covers: string[];
  structure: string;
  entry: string[];
};

/** Mātauranga Māori programmes, delivered in partnership with Te Wānanga o Aotearoa. */
export const programmes: Programme[] = [
  {
    code: "l3-tikanga",
    name: "Certificate in Tikanga",
    qualification: "Te Pōkaitahi Tikanga (Mātauranga Māori) Kaupae 3 — NZ Certificate in Tikanga (Mātauranga Māori) Level 3",
    provider: "Te Wānanga o Aotearoa",
    level: "Level 3",
    summary:
      "For people who wish to develop an understanding of tikanga within a specialist field, founded on a Māori world view. This introductory programme gives you the foundations of what tikanga is, why it exists, and how it shows itself in practice.",
    covers: [
      "The traditional thinking behind tikanga and how it is applied in te ao Māori and the modern world",
      "How to manage and apply tikanga across leadership, problem solving and research",
      "Protocols and cultural practices that provide solutions to modern-day problems",
    ],
    structure:
      "Full-time — 60 credits over 20 weeks, with 108 contact hours (about 6 hours a week) across noho, one-day wānanga and kura whakaako, plus about 27 hours a week of learning activities.",
    entry: [
      "At least 16 years of age",
      "New Zealand citizen (or citizen of Australia, Tokelau, Niue, Cook Islands) or permanent resident",
      "Reside in New Zealand",
    ],
  },
  {
    code: "l4-rongoa",
    name: "Certificate in Rongoā",
    qualification: "New Zealand Certificate in Tikanga (Rongoā) Level 4",
    provider: "Te Wānanga o Aotearoa",
    level: "Level 4",
    summary:
      "Become a kaitiaki of rongoā Māori and connect with the mātauranga of our tūpuna to address the wellness needs of today. This programme introduces you to the natural world of rongoā and the customs and protocols that surround it.",
    covers: [
      "The relationship and differences between rongoā and hauora",
      "Tikanga and te reo Māori associated with harvesting rongoā",
      "Relationships between ngā atua Māori and rongoā",
    ],
    structure:
      "Full-time — 120 credits over 38 weeks: weekly kura whakaako (3 hours), 8 noho marae (23 hours each) and 4 one-day wānanga (9 hours each), plus about 24 hours a week of learning activities.",
    entry: [
      "At least 16 years of age",
      "New Zealand citizen (or citizen of Australia, Tokelau, Niue, Cook Islands) or permanent resident",
      "Reside in New Zealand",
      "Hold a New Zealand Certificate in Tikanga Level 3, or demonstrate equivalent knowledge and skills",
    ],
  },
  {
    code: "l5-rongoa",
    name: "Diploma in Rongoā",
    qualification: "New Zealand Diploma in Tikanga (Rongoā) Level 5",
    provider: "Te Wānanga o Aotearoa",
    level: "Level 5",
    summary:
      "Take your knowledge of rongoā to an advanced level. Deepen your understanding of rongoā Māori history and practices, and become a kaitiaki of rongoā for future generations, supported by a nationally recognised qualification.",
    covers: [
      "Analysing rongoā models",
      "The WAI 262 claim and how it influences rongoā Māori practice",
      "Rangahau (research)",
      "Preparing rongoā within a specific kaupapa",
      "Using te reo Māori to communicate tikanga practices",
      "Critiquing karakia and takutaku",
    ],
    structure: "Delivered in partnership with Te Wānanga o Aotearoa. Contact us for the current delivery schedule.",
    entry: [
      "At least 16 years of age",
      "Hold a New Zealand Certificate in Tikanga (Rongoā) Level 4, or demonstrate equivalent knowledge and skills",
    ],
  },
];

export type Partner = {
  name: string;
  blurb: string;
  url?: string;
  /** Logo in /public/partners. Omitted where the Trust has not supplied one. */
  logo?: string;
  /** Funders and grant-makers are grouped separately from delivery partners. */
  kind?: "partner" | "funder";
};

/** Organisations THMCT works alongside, and the funders who make the mahi possible. */
export const partners: Partner[] = [
  {
    name: "ACC",
    blurb:
      "ACC provides a range of kaupapa Māori services so that services by Māori, with Māori and for Māori are available to all injured New Zealanders — including better access to rongoā Māori. THMCT is an approved ACC vendor (VBC205).",
    url: "https://www.acc.co.nz",
    logo: "/partners/acc.png",
  },
  {
    name: "Health New Zealand — Te Whatu Ora",
    blurb:
      "Partnered with the rongoā community to co-design the kaupapa across Te Tai Tokerau. Rongoā Māori services under the Te Hiku pilot operate from Te Waka Hauora, Kaitaia Hospital, and are available to all. Nau mai, haere mai whānau!",
    url: "https://www.tewhatuora.govt.nz",
    logo: "/partners/te-whatu-ora.png",
  },
  {
    name: "Southern Cross Health Insurance",
    blurb:
      "Health insurance partner — supporting whānau to access rongoā Māori and wellbeing services through their cover.",
    url: "https://www.southerncross.co.nz",
    logo: "/partners/southern-cross.svg",
  },
  {
    name: "TELUS Health",
    blurb:
      "Employee Assistance Programme (EAP) provider — connecting workplaces and their people with our rongoā Māori services.",
    url: "https://www.telus.com/en/health",
    logo: "/partners/telus-health.png",
  },
  {
    name: "Habit Health",
    blurb:
      "EAP and rehabilitation partner, referring whānau to culturally grounded rongoā Māori care across Te Tai Tokerau.",
    url: "https://www.habit.health",
    logo: "/partners/habit-health.png",
  },
  {
    name: "Instep",
    blurb:
      "Part of Skills Group — an Employee Assistance Programme provider whose members can access our rongoā Māori services.",
    url: "https://www.instep.co.nz",
    logo: "/partners/instep.png",
  },
  {
    name: "Te Wānanga o Aotearoa",
    blurb:
      "Our education partner — a uniquely Māori learning environment for everyone, delivering our Tikanga and Rongoā qualifications from Level 3 through Level 5.",
    url: "https://www.twoa.ac.nz",
  },
  {
    name: "Cliniko",
    blurb:
      "Practice management software used by healthcare practitioners in more than 95 countries — managing schedules, treatment notes, invoices and payments for our clinics.",
    url: "https://www.cliniko.com",
    logo: "/partners/cliniko.png",
  },
  {
    name: "Earthsent",
    blurb:
      "Provides our Rongoā Māori-formulated skincare products and natural oils, using botanicals native to Aotearoa New Zealand to enhance wellness and healing.",
    logo: "/partners/earthsent.png",
  },
  {
    name: "Volunteering Northland",
    blurb:
      "Supports our volunteer programme across Te Tai Tokerau, connecting whānau who want to give time and skills with our kaupapa.",
    url: "https://www.volunteeringnorthland.nz",
  },

  // ── Funders and grant-makers ──
  {
    name: "Grassroots Trust",
    blurb:
      "Community funder supporting THMCT's rongoā, wellbeing and rangatahi kaupapa across Te Tai Tokerau.",
    url: "https://grassrootstrust.co.nz",
    logo: "/partners/grassroots-trust.png",
    kind: "funder",
  },
  {
    name: "Community Organisation Grants Scheme (COGS)",
    blurb:
      "Government grants scheme funding community-led wellbeing initiatives — supporting our mahi with whānau and hapori.",
    url: "https://www.dia.govt.nz",
    logo: "/partners/cogs.png",
    kind: "funder",
  },
  {
    name: "Oxford Sports Trust",
    blurb:
      "Charitable funder assisting the community — supporting THMCT's programmes and events.",
    url: "https://www.oxfordsportstrust.co.nz",
    logo: "/partners/oxford-sports-trust.png",
    kind: "funder",
  },
  {
    name: "Pub Charity",
    blurb:
      "Charitable gaming trust supporting community health, education and sport initiatives across Aotearoa.",
    url: "https://www.pubcharitylimited.org.nz",
    logo: "/partners/pub-charity.png",
    kind: "funder",
  },
];

export type Panui = { title: string; date: string; blurb: string; image?: string };

/** Published pānui and news items — matches the six posts on thmct.org.nz/blog. */
export const panui: Panui[] = [
  {
    title: "Volunteering Northland Pānui — New Board of Trustees",
    date: "6 December 2022",
    blurb: "The Volunteering Northland AGM took place on 20 October 2022. A huge welcome to the newly elected Board of Trustees.",
    image: "/imported/volunteering-northland.jpg",
  },
  {
    title: "Kaitiaki set on fulfilling her promise",
    date: "3 May 2022",
    blurb: "Northland Age interview with Teresa Hart — 3 May 2022.",
    image: "/imported/teresa-hart-story-a.jpg",
  },
  {
    title: "Rongoā Māori for Pipiwai marae",
    date: "29 April 2022",
    blurb: "Te Karere interview, 29 April 2022. Rongoā Māori services return to Tau Henare Marae, Pipiwai, in a bid to revive traditional methods of healing amongst Ngāti Hine hapū.",
    image: "/imported/rongoa-maori-pipiwai-marae.jpg",
  },
  {
    title: "Kotahitanga",
    date: "1 October 2021",
    blurb: "About our initiative: Kotahitanga — unity in the community across Ngāpuhi Nui Tonu.",
    image: "/imported/kotahitanga-initiative.png",
  },
  {
    title: "NDHB Te Hiku o Te Ika Pilot Project",
    date: "18 March 2021",
    blurb: "Pilot project delivered in partnership with the Northland DHB — 1 December 2020 to 30 November 2021.",
    image: "/imported/ndhb-te-hiku-pilot.jpeg",
  },
  {
    title: "Rongoā Māori clinic opens in Kaitaia Hospital",
    date: "17 March 2021",
    blurb: "Te Karere interview, 17 March 2021 — the first Whare o Rongoā opens inside Kaitaia Hospital.",
    image: "/imported/kaitaia-hospital-opening.jpeg",
  },
];

export type Milestone = { date: string; title: string; desc: string; future?: boolean };

export const timeline: Milestone[] = [
  { date: "March 1991", title: "Te Houtaewa Challenge begins", desc: "Annual event celebrating the legacy of Te Houtaewa — physical wellbeing, cultural identity and whānau connection." },
  { date: "27 February 2003", title: "THMCT formally registered", desc: "Registered as a Charitable Trust, named in honour of Te Houtaewa." },
  { date: "2005", title: "Tihewa Mauri PHO established", desc: "Expanding primary health capabilities across Te Hiku." },
  { date: "2010 – 2012", title: "Ngāpuhi Nui Tonu mō Rongoā", desc: "Foundations formalised through Paepae Matua and the Marae Model — wānanga, hui and the Tikanga Document." },
  { date: "December 2012", title: "Deed of Variation signed", desc: "Governance aligned with the Charities Commission." },
  { date: "April 2018", title: "Teresa Hart appointed CEO", desc: "Carrying forward the clinical and cultural leadership built through Paepae Matua." },
  { date: "2018 – 2020", title: "Rongoā services re-established", desc: "Mirimiri, karakia and whitiwhiti kōrero return under a revitalised model of care." },
  { date: "Oct 2020 – Jun 2021", title: "Far North Rongoā Māori Pilot", desc: "THMCT leads the Far North Rongoā Māori Pilot Project." },
  { date: "17 March 2021", title: "Kaitaia Hospital launch", desc: "Pōwhiri and service launch at Kaitaia Hospital, in honour of Harold Wetere." },
  { date: "August 2021", title: "Hospital-based Whare Rongoā pilot", desc: "Begins in partnership with Te Whatu Ora." },
  { date: "May 2022", title: "Telehealth & mobile outreach", desc: "Added; planning begins for the Rongoā Māori Academy." },
  { date: "2023", title: "Te Aka Whai Ora contract delivered", desc: "Over 400 sessions across Te Hiku o Te Ika; hospital integration deepens." },
  { date: "2024", title: "Cable Bay Whare Rongoā opens", desc: "Fully operational; Wednesday Wānanga launched; over 85% of whānau report wellbeing gains." },
  { date: "2025", title: "Trust Deed updated", desc: "Compliance with the 2005 Charities Act; Rongoā Māori Academy planning advances." },
  { date: "By 2030", title: "Future Vision", desc: "Rongoā integrated across Ngāpuhi Nui Tonu hospital sites, a national Rongoā Māori Academy, and a dedicated Rongoā pharmacy — Whānau are Healthy, Happy, and Heard.", future: true },
];

export const board = [
  { name: "Ngaire Teresa Hart", role: "Executive Chair (founder; CEO from April 2018)" },
  { name: "Linda Sharon Pikari", role: "Trustee" },
  { name: "Maraea Katherine Hart", role: "Trustee" },
  { name: "Ngahine Lum", role: "Trustee" },
];

/**
 * Headline impact statistics shown in the green band on the home and impact pages.
 * Figures are THMCT / Cliniko-verified for the period 2021 – May 2025 (source: the
 * Trust's Ngā Kākano o te Rongoā funding report). Editable in Admin.
 */
export const impactStats = [
  { label: "Appointments delivered (2021–2025)", value: "8,653" },
  { label: "Improved physical wellbeing", value: "92%" },
  { label: "Koha appointments for kaumātua & kuia", value: "2,835" },
  { label: "Spiritual upliftment & cultural safety", value: "100%" },
];

/**
 * Wellbeing metrics & indicators — the difference our care makes for whānau.
 * Cliniko-verified, 2024–2025.
 */
export const wellbeingIndicators = [
  { value: "92%", label: "Improved physical wellbeing" },
  { value: "88%", label: "Reduced isolation & emotional stress" },
  { value: "100%", label: "Spiritual upliftment & cultural safety" },
  { value: "60%", label: "Became community mentors or cultural facilitators" },
];

/** What we have delivered to date — 2021 to May 2025. */
export const impactToDate = [
  { value: "8,653", label: "Total appointments delivered" },
  { value: "2,835", label: "Koha-based appointments for kuia & kaumātua" },
  { value: "$1,081,625", label: "Total service value" },
  { value: "$354,375", label: "Fees-free care for elders" },
  { value: "1,923", label: "Average appointments each year" },
  { value: "3 + 1", label: "Whare o Rongoā (Northland) plus Tāmaki Makaurau" },
];

/**
 * Cost-efficiency of the kaupapa — culturally grounded care that also saves the
 * health system money. Cliniko-verified.
 */
export const valueMetrics = [
  { value: "$125", label: "Cost per appointment" },
  { value: "$750", label: "Cost per client each year (avg. 6 sessions)" },
  { value: "$3,000–$7,000", label: "Cost of one hospital visit per elder" },
  { value: "$1.50–$3", label: "Saved for every $1 invested" },
];

/** Financial growth — from short-term survival to long-term sustainability. */
export const financialGrowth = {
  note:
    "With the support of funders like Grassroots Trust, THMCT has shifted from short-term survival to long-term sustainability — investing in people, systems and culturally safe care.",
  income: [
    { year: "2022", value: "$235,373" },
    { year: "2023", value: "$299,272" },
    { year: "2024", value: "$1,002,806" },
  ],
  highlights: [
    { value: "$1M+", label: "Annual income — responsiveness to demand" },
    { value: "880%", label: "Growth in net assets" },
  ],
};

export type CaseStudy = {
  slug: string;
  title: string;
  tag: string;
  summary: string;
  stats: { value: string; label: string }[];
  image?: string;
  /** Full detail for the case-study page. */
  challenge?: string;
  approach?: string;
  outcome?: string;
  quote?: { mi?: string; en: string };
};

/**
 * Case studies — programme outcomes grounded in the Trust's own verified data
 * (THMCT / Cliniko, 2021 – May 2025; Ngā Kākano o te Rongoā funding report).
 * These describe our mahi at the kaupapa level; no individual whānau are identified.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "kaumatua-at-the-heart",
    title: "Kaumātua & kuia at the heart",
    tag: "Elder wellbeing",
    summary:
      "Nearly one in four kaumātua in Te Tai Tokerau live in isolation or poor housing. Koha-based, culturally safe rongoā care meets them where they are — reducing isolation and restoring mana.",
    stats: [
      { value: "2,835", label: "Koha appointments for kuia & kaumātua" },
      { value: "88%", label: "Reduced isolation & emotional stress" },
      { value: "$354,375", label: "Fees-free care delivered to elders" },
    ],
    image: "/imported/gentle-care.jpg",
    challenge:
      "Māori aged 45+ face the highest rates of chronic illness, mental distress and unmet health needs, and nearly one in four kaumātua in Te Tai Tokerau live in isolation or poor housing. Mainstream care is often rushed, transactional and difficult to reach in rural areas — and frequently carries a cultural mismatch for kaumātua, whose care pathways rarely reflect te ao Māori, wairua or intergenerational roles.",
    approach:
      "We deliver koha-based, culturally safe rongoā where whānau are — through our fixed Whare o Rongoā and mobile & tele-Rongoā outreach to rural communities. Care is provided by practitioners who understand whānau by whakapapa, not just diagnosis, with cultural supervision and mentoring behind them. The kaupapa sustains around 2,400 fees-free appointments a year for kuia and kaumātua.",
    outcome:
      "2,835 koha-based appointments were delivered to kuia and kaumātua, with $354,375 of care provided fees-free. 88% of whānau reported reduced isolation and emotional stress, and 60% of regular users went on to become community mentors or cultural facilitators — turning care into a cycle of intergenerational strength.",
    quote: {
      mi: "Nāu te rourou, nāku te rourou, ka ora ai te iwi",
      en: "With your food basket and my food basket, our people will thrive.",
    },
  },
  {
    slug: "rongoa-inside-the-hospital",
    title: "Rongoā inside the hospital — the Te Hiku pilot",
    tag: "Health-system integration",
    summary:
      "In March 2021 the first Whare o Rongoā opened inside Kaitaia Hospital, co-designed with Health New Zealand — Te Whatu Ora. THMCT has since grown from a single clinic day each week to a seven-day service across three sites.",
    stats: [
      { value: "7 days", label: "Weekly service across three sites" },
      { value: "100%", label: "Experienced spiritual upliftment & cultural safety" },
      { value: "12+", label: "New practitioners in the training pipeline" },
    ],
    image: "/imported/kaitaia-hospital-opening.jpeg",
    challenge:
      "Northland has the lowest life expectancy and the highest preventable death rates in the country, and 37.4% of Northlanders are Māori. Despite delivering stronger outcomes, kaupapa Māori providers have long been undervalued and underfunded, often operating on short-term contracts or koha — leaving rongoā outside the formal care pathway.",
    approach:
      "In March 2021 the first Whare o Rongoā opened inside Kaitaia Hospital, co-designed with Health New Zealand — Te Whatu Ora through the Te Hiku pilot at Te Waka Hauora. Rongoā was woven directly into the hospital pathway — spiritually safe, whānau-led and available to all — and paired with a pipeline to train 12+ new culturally matched practitioners through South Pacific College.",
    outcome:
      "The service grew from a single clinic day each week to a seven-day service across three sites. 100% of whānau experienced spiritual upliftment and cultural safety, and 92% reported improved physical wellbeing — proof that rongoā and mainstream care strengthen one another when they sit side by side.",
    quote: {
      en: "Not just treating illness — but uplifting whānau potential, identity and intergenerational connection.",
    },
  },
  {
    slug: "a-sustainable-kaupapa",
    title: "A sustainable kaupapa",
    tag: "Value & sustainability",
    summary:
      "Culturally grounded care that also protects the public purse. THMCT's income grew past $1M while a rongoā appointment costs a fraction of an elder's hospital visit — with strengthened net assets ensuring continuity of care.",
    stats: [
      { value: "$1M+", label: "Annual income (up from $235k)" },
      { value: "880%", label: "Growth in net assets" },
      { value: "$1.50–$3", label: "Saved for every $1 invested" },
    ],
    image: "/imported/wananga-photo.webp",
    challenge:
      "Kaupapa Māori providers deliver stronger outcomes but have often survived on short-term contracts or koha, leaving elder wellbeing exposed to funding fluctuations and service gaps. Sustaining culturally safe care means proving both its human value and its value to the wider health system.",
    approach:
      "With the support of funders like Grassroots Trust, THMCT shifted from short-term survival to long-term sustainability — reinvesting strategically in people, systems and culturally safe care. The economics are compelling: a rongoā appointment costs about $125, against $3,000–$7,000 for a single elder's hospital visit.",
    outcome:
      "Annual income grew from $235,373 to over $1,002,806, with net assets up 880% — strengthening continuity of care in the face of funding changes. Across the kaupapa, 8,653 appointments have delivered $1,081,625 of service value, saving an estimated $1.50–$3 for every $1 invested.",
    quote: {
      en: "From short-term survival to long-term sustainability — investing wisely in people, systems and culturally safe care.",
    },
  },
];

/** Primary public navigation — Master Build Prompt §6. */
export const nav = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Ko Wai Mātou", href: "/about" },
      { label: "Our Purpose", href: "/about/purpose" },
      { label: "Our Values", href: "/about/values" },
      { label: "Our Vision", href: "/about/vision" },
      { label: "Our People", href: "/about/people" },
      { label: "Teresa / Leadership", href: "/about/leadership" },
      { label: "Kotahi — Unity in the Community", href: "/about/kotahi" },
    ],
  },
  {
    label: "Whare o Rongoā",
    short: "Whare Rongoā",
    href: "/whare-o-rongoa",
    children: [
      { label: "Practitioners", href: "/whare-o-rongoa/practitioners" },
      { label: "Locations", href: "/locations" },
      { label: "Services", href: "/services" },
      { label: "Book Appointment", href: "/book" },
    ],
  },
  {
    label: "Services & Programs",
    short: "Services",
    href: "/services",
    children: [
      { label: "Rongoā Māori", href: "/services/rongoa" },
      { label: "Hauora Health", href: "/services/hauora" },
      { label: "Mātauranga Māori", href: "/services/matauranga" },
      { label: "Tāpoi Wairua", href: "/services/tapoi" },
    ],
  },
  { label: "Volunteer", href: "/volunteer" },
  {
    label: "Community Impact",
    short: "Community",
    href: "/community",
    children: [
      { label: "Partners in Progress", href: "/community/partners" },
      { label: "THMCT Community Impact", href: "/community/impact" },
      { label: "Case Studies", href: "/community/case-studies" },
      { label: "Charitable Initiatives", href: "/community/charitable" },
      { label: "Catalyst for Change", href: "/community/catalyst" },
      { label: "Visionary Sponsorships", href: "/community/sponsorships" },
    ],
  },
  { label: "Pānui / News", short: "Pānui", href: "/panui" },
  { label: "Contact", href: "/contact" },
];
