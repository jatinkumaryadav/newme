# Newme - Vacation Rental Platform

Production-ready monorepo starter inspired by Hostaway/Lodgify.

## Deployability status
This project is a **deployable foundation**, not a finished market launch product yet. See `DEPLOYMENT.md` for the go-live checklist and production rollout steps.

## Stack
- Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion v11
- Node.js/Express API + Prisma + PostgreSQL + Redis + Stripe
- NextAuth (OAuth + Email) role-ready auth model
- Zod validation, Helmet, CORS, rate limiting for OWASP-aligned security hardening

## Monorepo layout
```
apps/
  web/    # Next.js frontend
  api/    # Express API + tRPC-ready router surface
shared/   # Shared validation schemas/types
prisma/   # Database schema + migration
```

## Quickstart
1. Copy `.env.example` to `.env` and fill secrets.
2. Start local infra: `docker compose up -d`.
3. Install dependencies: `pnpm install`
4. Run migrations: `pnpm prisma:migrate`
5. Start dev: `pnpm dev`

## Core features included
- Owner/Guest/Admin structure with dashboard and admin routes
- Search/listing/booking route scaffolding + Stripe PaymentIntent integration
- Real-time availability stream via Redis pub/sub + SSE
- Cloudinary upload signature endpoint
- Email notifications via Resend
- SEO: metadata + sitemap + RSS
- PWA: manifest + service worker
- Performance tooling: Lighthouse CI + Artillery scenario
- Tests: Vitest unit + Playwright E2E baseline


## Reliability & market-live testing
- Functional verification matrix: `docs/VALIDATION_VERIFICATION_TESTING.md`
- Baseline load test: `pnpm load:test`
- 10k virtual user stress test: `pnpm load:test:10k`
- Full quality gate: `pnpm verify:all`

## Deployment
- `vercel.json` provided for frontend deployment.
- API should be deployed to a Node host (or migrated into Next route handlers).
- Full go-live checklist in `DEPLOYMENT.md`.
