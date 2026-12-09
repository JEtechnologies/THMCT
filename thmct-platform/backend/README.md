# Backend

The server side of the THMCT platform.

Next.js keeps API routes co-located with pages, so the actual HTTP handlers
live in `src/app/api/`. Everything else that runs on the server — the
database, the shared server-only libraries, and the seed script — is
gathered here or clearly marked in `src/lib/`.

## What lives where

```
backend/
├─ README.md           This file
└─ prisma/
   ├─ schema.prisma    Data model (users, patients, appointments, documents, …)
   ├─ migrations/      Timestamped SQL migrations
   ├─ seed.ts          Populates the database with demo accounts and data
   └─ dev.db           SQLite database file (git-ignored in production)
```

Server-only libraries live under `src/lib/` and are marked with
`import "server-only";` at the top of the file. They are, effectively, the
"backend service" layer this project uses:

| File | Responsibility |
|------|----------------|
| `src/lib/prisma.ts`          | Prisma client singleton |
| `src/lib/auth.ts`            | Session cookies, JWT, password hashing |
| `src/lib/roles.ts`           | Role → panel routing + labels |
| `src/lib/storage.ts`         | File upload / download (local disk, swap to S3 in prod) |
| `src/lib/documentAccess.ts`  | Who can see which patient documents |
| `src/lib/documentQueries.ts` | Read-side helpers for documents |
| `src/lib/careTeam.ts`        | Assembles a patient's care team |
| `src/lib/queries.ts`         | Patient timeline and other cross-entity queries |
| `src/lib/locale.ts`          | Read the visitor's language from a cookie |

HTTP endpoints live in `src/app/api/`:

| Route | Purpose |
|-------|---------|
| `POST /api/auth/login`       | Sign in |
| `POST /api/auth/logout`      | Sign out |
| `POST /api/auth/register`    | Create a patient account |
| `POST /api/documents/upload` | Save a patient document (permission-checked) |
| `GET  /api/documents/[id]`   | Stream a document to the caller (permission-checked) |
| `DELETE /api/documents/[id]` | Soft-delete a document + remove the file |
| `POST /api/appointments/*`   | Create / cancel / reschedule appointments |
| `POST /api/treatments/*`     | Save and amend treatment notes |
| `POST /api/insurance-claims/*` | Update claim decisions |
| `POST /api/contact`, `POST /api/volunteer` | Public form submissions |

## Common commands

```bash
npm run dev          # Start the whole app (front + back) on http://localhost:3000
npm run db:seed      # Populate the database
npm run db:reset     # Wipe the database and re-seed
npm run db:migrate   # Apply / create a Prisma migration
npm run db:studio    # Open Prisma Studio in the browser
```

## Swapping to PostgreSQL in production

1. Change the datasource in `prisma/schema.prisma` from `sqlite` to `postgresql`.
2. Set `DATABASE_URL` in `.env` to your Postgres connection string.
3. `npm run db:migrate` — Prisma creates the tables.
4. `npm run db:seed` — same demo data (optional).

## Swapping local uploads to S3

`src/lib/storage.ts` exports two functions — `saveUpload` and `readStored`.
Replace their bodies with an S3/GCS client and everything else keeps working;
the API routes and permission checks do not change.
