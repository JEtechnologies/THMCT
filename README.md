# THMCT

Te Houtaewa Māori Charitable Trust — public website.

## Repo structure

```
THMCT/
└── frontend/        ← the entire website lives here (Next.js 15 + React 19 + Tailwind)
```

Everything frontend-related is inside **[`frontend/`](./frontend)**. There is no separate backend repo — forms (booking, contact, volunteer) are sent as email directly via FormSubmit.

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Opens on `http://localhost:3000`.

## Build for production

```bash
cd frontend
npm run build
npm start
```

---

## Where the pages live

All pages are under **`frontend/src/app/`** (Next.js App Router — each folder with a `page.tsx` is a URL).

### Public pages (visitor-facing)

Path on disk → URL

| Folder (`frontend/src/app/(public)/...`) | URL |
|---|---|
| `page.tsx` | `/` (home) |
| `about/page.tsx` | `/about` |
| `about/purpose/page.tsx` | `/about/purpose` |
| `about/values/page.tsx` | `/about/values` |
| `about/vision/page.tsx` | `/about/vision` |
| `about/people/page.tsx` | `/about/people` |
| `about/leadership/page.tsx` | `/about/leadership` |
| `about/kotahi/page.tsx` | `/about/kotahi` |
| `book/page.tsx` | `/book` (appointment form) |
| `contact/page.tsx` | `/contact` |
| `community/page.tsx` | `/community` + sub-pages (impact, partners, case-studies, catalyst, charitable, sponsorships) |
| `locations/page.tsx` | `/locations` |
| `panui/page.tsx` | `/panui` (news) |
| `services/page.tsx` | `/services` + sub (rongoa, hauora, matauranga, tapoi) |
| `support/page.tsx` | `/support` |
| `volunteer/page.tsx` | `/volunteer` + `/volunteer/register` |
| `whare-o-rongoa/page.tsx` | `/whare-o-rongoa` + `/practitioners` |
| `privacy/page.tsx` | `/privacy` |
| `terms/page.tsx` | `/terms` |

### API routes (forms → email)

| File | URL | What it does |
|---|---|---|
| `frontend/src/app/api/booking/route.ts` | `POST /api/booking` | Appointment request → emails `bookings@thmct.co.nz` (cc `info@thmct.org.nz`) |
| `frontend/src/app/api/contact/route.ts` | `POST /api/contact` | Contact enquiry → emails `info@thmct.org.nz` |
| `frontend/src/app/api/volunteer/route.ts` | `POST /api/volunteer` | Volunteer application → emails `info@thmct.org.nz` |

All three use [FormSubmit](https://formsubmit.co) — no SMTP keys needed. First submission to a new address triggers a one-time activation email on the destination inbox.

---

## Where the other pieces live

| Folder | What it holds |
|---|---|
| `frontend/src/app/` | Pages & API routes (above) |
| `frontend/src/app/(public)/layout.tsx` | Shared public layout (Header + Footer wrapper) |
| `frontend/src/app/layout.tsx` | Root HTML layout, fonts, global metadata |
| `frontend/src/app/globals.css` | Global Tailwind styles & custom CSS tokens |
| `frontend/src/components/site/` | Shared UI: `Header`, `Footer`, `PageHero`, `Tohu` (logo), `HeroIllustration`, `LanguageSwitcher`, `PartnerLogo`, `Reveal` |
| `frontend/src/lib/site.ts` | **Single source of truth** for site content: org details, contact, locations, services, nav, impact stats, case studies, partners, programmes |
| `frontend/src/lib/nav.ts` | Builds the header nav from i18n strings |
| `frontend/src/lib/i18n.ts` + `locale.ts` | English / Māori translations |
| `frontend/src/lib/cn.ts` | Tailwind class merge helper |
| `frontend/public/` | Static assets (logos, imported images, partner logos, illustrations) |

## Tech

- **Next.js 15** (App Router, Turbopack)
- **React 19**
- **Tailwind CSS v4**
- **TypeScript 5**
- **Zod** for form validation
- **FormSubmit** for email delivery (no backend / DB)
