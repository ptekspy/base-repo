# Possible Upgrades

This document captures practical next upgrades for the current starter repo.

## Priority 1: Security and Correctness

1. Environment validation at startup.
- Add runtime validation for required env vars with clear error messages.
- Suggested location: `packages/lib` for shared env parsing and schemas.

2. Production guardrails for admin bootstrap route.
- Lock down `/api/admin/create-admin` so it cannot be used in production.
- Add strict checks around `NODE_ENV`, host allowlist, and one-time usage semantics.

3. Auth hardening and edge case handling.
- Add email verification, password reset, session invalidation, and failed sign-in throttling.
- Suggested locations: `packages/auth`, `packages/api`, `apps/web/app/(guest)`.

4. Centralized RBAC policy layer.
- Define reusable authorization checks instead of role checks spread across pages/routes.
- Suggested location: `packages/lib` or `packages/auth`.

## Priority 2: Data and API Architecture

5. Formal DAL for auth-facing entities.
- Expand `packages/api` with CRUD-style server files per model and strong input validation.
- Keep all DB access in DAL boundaries.

6. Query/mutation coverage for all user/admin operations.
- Add corresponding `@tanstack/react-query` wrappers in `packages/query` for every DAL function.
- Keep key factories centralized and deterministic.

7. Consistent API error model.
- Standardize error shape, status mapping, and typed domain errors.
- Helps UI error UX and observability.

8. Seed and fixture strategy.
- Add deterministic local seed data and reusable test fixtures.
- Support quick onboarding and repeatable integration tests.

## Priority 3: Testing and Reliability

9. End-to-end auth and route protection tests.
- Add Playwright scenarios for sign-up, sign-in, redirects, admin-only pages, and logout.

10. Integration tests for DAL + Prisma.
- Add DB-backed tests for `packages/api` paths using an isolated test database.

11. Contract tests for query wrappers.
- Verify query key shape, invalidation strategy, and mutation side effects.

12. CI quality gates.
- Enforce `lint`, `check-types`, and `test` in CI for all affected packages/apps.
- Add migration consistency checks in CI.

## Priority 4: Observability and Operations

13. Structured logging and request tracing.
- Add correlation IDs and JSON logs for routes/server actions.

14. Error monitoring.
- Add Sentry (or equivalent) for server and client runtime exceptions.

15. Audit trail for admin actions.
- Persist privileged actions and security-relevant events.

16. Runtime health checks.
- Add basic readiness/liveness checks for app and DB connectivity.

## Priority 5: Developer Experience

17. Architecture documentation.
- Add `DOCS/ARCHITECTURE.md` describing package boundaries and decision rules.

18. Local onboarding guide.
- Add `DOCS/LOCAL_SETUP.md` for env, Docker, Prisma, and first-run commands.

19. Monorepo conventions guide.
- Document where business logic, UI, DAL, and query wrappers belong.

20. Release and migration notes.
- Track schema/data and auth flow changes in a changelog process.

## Suggested Rollout Order

1. Env validation + admin route production lock.
2. RBAC centralization + auth lifecycle completion.
3. DAL/query expansion and error model standardization.
4. E2E and integration tests.
5. Observability and audit logging.
6. Documentation and CI hardening.
