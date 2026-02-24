# Deployment & Go-Live Readiness

## Is it deployable today?
**Partially**. The repo is deployable as a **foundation**, but it is **not yet market-live ready** until the checklist below is completed.

## Production deployment target (Vercel + managed services)
- Web app: Vercel project rooted at `apps/web`
- API app: deploy on Render/Fly/Railway (or convert API to Next route handlers)
- Database: managed PostgreSQL (Neon/Supabase/RDS)
- Cache/pubsub: managed Redis (Upstash/Redis Cloud)
- Object media: Cloudinary
- Payments: Stripe (live mode)

## Go-live checklist

### 1) Environments & secrets
- Set all values from `.env.example`.
- Use separate `dev`, `staging`, `prod` Stripe keys and webhook secrets.
- Rotate secrets quarterly.

### 2) Data & migrations
- Run Prisma migrations on each release:
  - `pnpm prisma:migrate`
- Enable backups + PITR on production PostgreSQL.

### 3) Security
- Keep `helmet`, `cors`, and rate limiting enabled.
- Ensure auth callbacks and trusted origins are production-only.
- Add bot protection/WAF in front of API.
- Add audit logging for admin actions.

### 4) Reliability
- Add uptime checks for:
  - `GET /healthz` on API
  - home page on web
- Configure alerts for 5xx rate, p95 latency, payment failures.

### 5) Testing gates for release
- Unit tests (Vitest)
- E2E smoke (Playwright)
- Performance baseline (Lighthouse CI)
- Load profile (Artillery)

### 6) Compliance & legal
- Terms, privacy policy, cookie consent
- Tax/VAT handling where required
- Refund/cancellation policy surfaced in booking flow

## First market launch recommendation
1. Deploy to staging.
2. Verify booking happy path end-to-end with Stripe test mode.
3. Run load test at realistic ramp before increasing concurrency.
4. Enable production Stripe and deploy with rollout window.
