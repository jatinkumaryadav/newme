# Validation, Verification, and Testing (V&V)

## Goal
Provide repeatable software quality checks to move from scaffold to market-live reliability.

## Test pyramid
1. **Unit tests** (fast): schemas, env validation, pricing/date math, utility functions.
2. **Integration tests**: API routes + mocked external services (Stripe/Cloudinary/Redis).
3. **E2E tests**: search -> listing -> booking happy path + auth + admin approval flow.
4. **Non-functional tests**: load, soak, resiliency, security scans, and Lighthouse.

## Verification matrix
- **Auth**: login/oauth/magic link success + failure cases, role authorization checks.
- **Listings**: create/update/search/filter input validation with Zod.
- **Bookings**: overlap prevention, pricing totals, Stripe intent lifecycle.
- **Availability**: Redis pub/sub and SSE broadcast correctness.
- **Admin**: approval and analytics response consistency.
- **Infrastructure**: `/healthz` liveness and `/readyz` dependency readiness.

## 10k virtual-user reliability testing
- Baseline: `pnpm load:test`
- Stress profile: `pnpm load:test:10k`
- Success criteria:
  - error rate < 1%
  - p95 latency < 500ms on `/api/listings`
  - p99 latency < 1200ms on `/api/bookings/availability`
  - zero sustained 5xx spikes > 30s

## Release gates
- `pnpm verify:all`
- `pnpm load:test`
- `pnpm load:test:10k`
- `pnpm dlx lhci autorun`

## Important reality check
"Test each and every function" at runtime is not practical for external providers; instead, enforce:
- 80%+ code coverage for deterministic logic,
- contract tests for external integrations,
- E2E coverage for all critical user journeys,
- staged canary deployment and observability alerts.
