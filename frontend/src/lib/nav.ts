import { dict, tr, type Locale } from "./i18n";

export type NavItem = {
  label: string;
  /** Shorter label used on the desktop bar where space is tight. */
  short?: string;
  href: string;
  children?: { label: string; href: string }[];
};

/** The public navigation, built in the visitor's chosen language. */
export function buildNav(locale: Locale): NavItem[] {
  const n = dict.nav;
  const s = (pair: Parameters<typeof tr>[0]) => tr(pair, locale);

  return [
    { label: s(n.home), href: "/" },
    {
      label: s(n.about),
      href: "/about",
      children: [
        { label: s(n.aboutKoWai), href: "/about" },
        { label: s(n.purpose), href: "/about/purpose" },
        { label: s(n.values), href: "/about/values" },
        { label: "Kaitiakitanga", href: "/about/kaitiakitanga" },
        { label: s(n.people), href: "/about/people" },
        { label: s(n.vision), href: "/about/vision" },
        { label: s(n.leadership), href: "/about/leadership" },
        { label: s(n.kotahi), href: "/about/kotahi" },
      ],
    },
    {
      label: "Whare Rongoā",
      short: "Whare Rongoā",
      href: "/whare-o-rongoa",
      children: [
        { label: s(n.practitioners), href: "/whare-o-rongoa/practitioners" },
        { label: s(n.locations), href: "/locations" },
        { label: s(n.book), href: "/book" },
      ],
    },
    {
      label: "Three interconnected pou",
      short: "Three interconnected pou",
      href: "/services",
      children: [
        { label: s(n.hauora), href: "/services/hauora" },
        { label: s(n.matauranga), href: "/services/matauranga" },
        { label: s(n.tapoi), href: "/services/tapoi" },
        { label: "Rongoā (Kaupapa)", href: "/services/rongoa" },
      ],
    },
    { label: s(n.volunteer), short: s(n.volunteerShort), href: "/volunteer" },
    {
      label: s(n.community),
      short: s(n.communityShort),
      href: "/community",
      children: [
        { label: s(n.partners), href: "/community/partners" },
        { label: s(n.impact), href: "/community/impact" },
        { label: s(n.caseStudies), href: "/community/case-studies" },
        { label: s(n.catalyst), href: "/community/catalyst" },
        { label: "Awhi tautoko", href: "/community/sponsorships" },
        { label: "Mahi Tahi", href: "/community/mahi-tahi" },
      ],
    },
    { label: s(n.panuiFull), short: s(n.panui), href: "/panui" },
    { label: s(n.contact), href: "/contact" },
  ];
}
