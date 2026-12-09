# Frontend

The user-facing side of the THMCT platform.

Next.js App Router — every folder under `src/app/` is a URL, every
`page.tsx` inside it is a rendered page.

## What lives where

```
src/
├─ app/
│  ├─ (public)/          Public marketing site
│  │  ├─ page.tsx          Home
│  │  ├─ about/…           About Us + sub-pages (Purpose, Values, Vision, People, Kotahi)
│  │  ├─ services/…        Services + sub-pages (Rongoā, Hauora, Mātauranga, Tāpoi)
│  │  ├─ whare-o-rongoa/   Clinics landing
│  │  ├─ locations/        All whare, hours, contact
│  │  ├─ volunteer/        Volunteer info + registration form
│  │  ├─ community/        Community Impact + sub-pages
│  │  ├─ panui/            News / Pānui
│  │  ├─ book/             Booking wizard entry point
│  │  ├─ support/          Koha / donation
│  │  ├─ contact/          Contact form
│  │  ├─ privacy/          Privacy Policy
│  │  └─ terms/            Terms & Conditions
│  ├─ (auth)/            Sign in and register
│  ├─ portal/            Patient portal
│  ├─ practitioner/      Doctor panel
│  ├─ admin/             Admin panel
│  ├─ insurance/         Insurance portal
│  └─ lab/               Laboratory portal
├─ components/
│  ├─ site/               Public site chrome (Header, Footer, PageHero, Tohu, LanguageSwitcher, PartnerLogo)
│  └─ panel/              Reusable UI for the signed-in panels (PanelShell, PatientTimeline, DocumentsSection, ui.tsx)
└─ lib/
   ├─ site.ts             Central content: contact details, locations, services, partners, whakataukī …
   ├─ i18n.ts             Bilingual dictionary (en / mi)
   ├─ nav.ts              Public navigation, built for the active locale
   └─ cn.ts               Small className helper
```

## Design system

Tokens live in `src/app/globals.css` inside `@theme { … }`. Change the
values there and every screen updates.

- **Palette** — cream `#f5f1e8`, kawakawa green `#2f6f4d`, deep kawakawa `#1f5a3a`, warm gold `#b8842c`, bright gold `#ecd8a0`.
- **Header** — transparent on the home page cream; solid deep-green with soft blur when the visitor scrolls.
- **Fonts** — Montserrat for UI + headings; Palatino serif for prose and quotes.
- **Icons** — [lucide-react](https://lucide.dev)
- **Charts** — Recharts

## Bilingual UI

The visitor can switch between English and te reo Māori from the header
switcher. The choice is stored in the `thmct_lang` cookie, so pages
re-render server-side in the chosen language.

Strings live in `src/lib/i18n.ts`. Each entry is a `{ en, mi }` pair; if a
term has no confirmed te reo (the Trust's guidelines forbid guesses), the
English is shown in both modes.

Only add te reo translations from a reputable source. Never machine-translate.

## Common commands

```bash
npm run dev        # http://localhost:3000
npm run build      # production build (63+ pages)
```
