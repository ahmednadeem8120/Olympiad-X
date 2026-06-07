# OLYMPIAD X — The City School Capital Campus Islamabad

Inter-school Olympiad event management platform.

## Architecture

```
olympiad-x/
├── backend/          Express + PostgreSQL API (TypeScript)
│   └── src/
│       ├── config/       env + db pool
│       ├── db/           schema.sql, migrations
│       ├── middleware/   auth (JWT), RBAC, error handler
│       ├── routes/       REST route definitions per module
│       └── controllers/  request handlers
├── frontend/         Next.js 14 (App Router) + Tailwind + Framer Motion
│   └── src/
│       ├── app/          pages (landing, register, tickets, dashboard...)
│       ├── components/   UI + section components
│       └── lib/          api client, helpers
└── docs/             deployment guide, API map, branding
```

## Stack
- **Frontend:** Next.js 14, TypeScript, TailwindCSS, Framer Motion. (GSAP/Three.js optional, add per-page.)
- **Backend:** Node.js, Express, PostgreSQL (`pg`).
- **Auth:** JWT access tokens + role-based access control.
- **Deploy:** Vercel (frontend), Railway/Render/AWS (backend + Postgres), S3 for uploads.

## Quick start

```bash
# Backend
cd backend
cp .env.example .env        # fill in DATABASE_URL, JWT_SECRET
npm install
psql "$DATABASE_URL" -f src/db/schema.sql
npm run dev                 # http://localhost:4000

# Frontend (new terminal)
cd frontend
cp .env.local.example .env.local
npm install
npm run dev                 # http://localhost:3000
```

## Build status
- [x] Project scaffold, schema, auth/RBAC, API map
- [x] Landing page
- [ ] Registration portal — next
- [ ] Ticket system (QR/PDF)
- [ ] Sports module (fixtures, brackets, live scores)
- [ ] Admin dashboard
- [ ] School portal
- [ ] Media center, sponsor module

See `docs/` for the API map and deployment guide.
