# Deployment Guide

## 1. Database (PostgreSQL)
Provision Postgres on Railway, Render, Neon, or AWS RDS. Then:
```bash
psql "$DATABASE_URL" -f backend/src/db/schema.sql
```

## 2. Backend (Express)
Deploy to Railway / Render / Fly.io / an AWS EC2 box.
Set env vars: `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_ORIGIN`, `PORT`.
```bash
cd backend && npm install && npm run build && npm start
```

## 3. Frontend (Next.js → Vercel)
- Import the `frontend/` directory as a Vercel project.
- Set `NEXT_PUBLIC_API_URL` to your deployed backend URL + `/api`.
- Vercel auto-builds on push.

## 4. File uploads (profile pics, ticket PDFs) → AWS S3
- Create an S3 bucket, generate IAM keys, and add a presigned-URL upload
  endpoint in the backend (`/uploads/sign`). Store returned URLs in
  `participants.profile_pic_url`.

## 5. Email verification
Plug a provider (Resend, SendGrid, SES) into `auth.controller.ts` where the
`TODO: send verifyToken` comment is, emailing a link to `/auth/verify?token=`.

## Production checklist
- [ ] Strong `JWT_SECRET` (32+ random bytes)
- [ ] `CLIENT_ORIGIN` locked to your domain (not `*`)
- [ ] Postgres backups enabled
- [ ] HTTPS enforced on API
- [ ] Rate limiting on `/auth/*`
