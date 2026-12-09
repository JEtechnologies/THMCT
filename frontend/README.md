# THMCT — Te Houtaewa Māori Charitable Trust Platform

A full-stack healthcare + Rongoā Māori management platform for THMCT.

## Live at a glance

- **Public website** — home, about, services, locations, booking, contact
- **Patient portal** — appointments, treatment history, documents, bills
- **Practitioner/Doctor panel** — patient records, treatment notes, care plans
- **Laboratory portal** — upload patient reports securely
- **Insurance portal** — review and process claims
- **Admin panel** — full oversight, graphs, CMS, reports

Bilingual: English and te reo Māori (visitor-chosen).

## Project structure

Next.js keeps the frontend and backend in one project, but the code is
organised so it is obvious which files belong to which side.

```
thmct-platform/
├─ src/
│  ├─ app/              ← Frontend pages + backend API routes (Next.js App Router)
│  │  ├─ (public)/        ← Public website pages         [frontend]
│  │  ├─ (auth)/          ← Login, register              [frontend]
│  │  ├─ portal/          ← Patient portal               [frontend]
│  │  ├─ practitioner/    ← Doctor panel                 [frontend]
│  │  ├─ admin/           ← Admin panel                  [frontend]
│  │  ├─ insurance/       ← Insurance portal             [frontend]
│  │  ├─ lab/             ← Laboratory portal            [frontend]
│  │  └─ api/             ← Backend HTTP endpoints       [backend]
│  ├─ components/       ← React components                [frontend]
│  └─ lib/              ← Shared code
│     ├─ auth.ts, prisma.ts, storage.ts, …               [backend — server-only]
│     ├─ documentQueries.ts, careTeam.ts, roles.ts, …    [backend — server-only]
│     └─ site.ts, i18n.ts, cn.ts                         [shared]
├─ backend/            ← Server-side artefacts (see backend/README.md)
│  └─ prisma/            Database schema, migrations, seed
├─ public/             ← Static assets (images, favicon, partner logos)
├─ uploads/            ← Uploaded patient documents (git-ignored, served through the API)
├─ FRONTEND.md         ← Frontend developer notes
└─ BACKEND.md          ← Backend developer notes
```

Every file in `src/lib/` that begins with `import "server-only";` is backend.

## Getting started

```bash
npm install
npm run dev:seed   # first time — creates SQLite db and demo data
npm run dev        # http://localhost:3000
```

## Demo logins

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@thmct.co.nz | admin123 |
| Super Admin | superadmin@thmct.co.nz | super123 |
| Practitioner | esta@thmct.co.nz | practitioner123 |
| Patient | patient@example.com | patient123 |
| Insurance | insurance@southerncross-demo.co.nz | insurance123 |
| Laboratory | lab@ncp-demo.co.nz | lab123 |

## Stack

- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4, Palatino serif + Montserrat sans
- **Database**: Prisma ORM + SQLite (swap the datasource to PostgreSQL for production)
- **Auth**: httpOnly session cookies + jose (JWT) + bcryptjs
- **Charts**: Recharts
- **Icons**: lucide-react

## Deployment notes

- Move the datasource from SQLite to PostgreSQL for production
- Move `uploads/` to S3/GCS (see `src/lib/storage.ts` — swap `saveUpload`/`readStored`)
- Set `AUTH_SECRET` to a strong random string
- Configure a real mail provider for outbound notifications
