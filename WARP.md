# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project context (from `srs.md`)
HORIZON is a multi-tenant SaaS platform for schools/coaching institutes.

Non-negotiable requirements to keep in mind while coding/designing:
- **Single codebase, multi-tenant**: every user (except Super Admin) belongs to exactly one tenant (`school_id`).
- **Data isolation is mandatory**: all “major” tables include `school_id` and all queries/mutations must be scoped to it.
- **SaaS-first**:
  - Central **Super Admin** panel for tenant onboarding and platform control.
  - **Subscriptions/plans** drive module access (feature toggles per plan); features must **auto-lock on expiry**.
  - Tenant onboarding must be **configuration-driven** (no code changes to add a school).
- **API documentation**: Swagger (or equivalent) is required.
- **Branding rules** (see the palette/branding section at the bottom of `srs.md`): school branding is configurable but color rules are constrained.

## Repo layout (current state)
- `backend/`: NestJS + TypeScript backend API (TypeORM + Postgres).
- `web-admin/`: placeholder directory (currently empty).
- `mobile-app/`: placeholder directory (currently empty).
- `src/`: currently only shared config (`src/config/database.config.ts`).
- `ormconfig.ts`: TypeORM config intended for CLI migrations.
- `srs.md`: the SRS (requirements and deliverables).

## Backend (NestJS) — common commands
Run all commands from `backend/` unless noted.

### Install
- `npm install`
- If you want a clean, lockfile-based install: `npm ci`

### Run
- Dev (watch): `npm run start:dev`
- Prod build: `npm run build`
- Run built app: `npm run start:prod`

### Lint / format
- Lint (currently auto-fixes): `npm run lint`
- Format: `npm run format`

### Tests
- Unit tests: `npm run test`
- Unit tests (watch): `npm run test:watch`
- Coverage: `npm run test:cov`
- E2E tests: `npm run test:e2e`

Run a single Jest test file (examples):
- `npm run test -- app.controller.spec.ts`
- `npm run test:e2e -- app.e2e-spec.ts`

Run a single test by name (pattern):
- `npm run test -- -t "should return\s+Hello"`

### Database / migrations (TypeORM)
From `backend/`:
- Create an empty migration: `npm run migration:create -- src/database/migrations/<migration-name>`
- Generate migration from entity diffs: `npm run migration:generate -- <migration-name>`
- Run migrations: `npm run migration:run`
- Revert last migration: `npm run migration:revert`

Environment variables:
- Backend README expects a `.env` file under `backend/` with `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_USER`, `DATABASE_PASSWORD`, `DATABASE_NAME`, plus JWT settings.

## Backend architecture (high-level)
This is currently a NestJS starter skeleton plus TypeORM wiring.

Request flow (typical NestJS):
- HTTP request → Controller → Service → (Repository/TypeORM) → DB

Key entrypoints:
- `backend/src/main.ts`: Nest bootstrap; listens on `PORT` (default 3000).
- `backend/src/app.module.ts`: root module; configures TypeORM via `databaseConfig`.

Persistence:
- TypeORM is intended as the ORM.
- Migrations live under `backend/src/database/migrations/`.

Important note about DB config paths (current mismatch):
- `backend/src/app.module.ts` imports `./config/database.config`.
- The repo currently contains `src/config/database.config.ts` (top-level), while `backend/src/config/` exists but is empty.
- Before relying on TypeORM initialization, ensure `backend/src/config/database.config.ts` exists (or adjust imports/paths consistently across app + migration tooling).

## Multi-tenancy implementation expectations (for future backend work)
When implementing modules/entities:
- Model `school_id` explicitly (entity column + indexes) on all tenant-scoped tables.
- Ensure every query/mutation is tenant-scoped (e.g., via request context + repository helpers / query builders).
- Super Admin operations are platform-scoped and must not leak cross-tenant access to tenant-scoped endpoints.
- Plan/module gating should be centralized (e.g., guard/interceptor) rather than ad-hoc `if` checks scattered across controllers.

## Notes for future repo growth
The SRS mandates:
- `web-admin/` (React) Super Admin + School Admin panels.
- `mobile-app/` (Flutter) for parents/students/teachers.
If those apps are added later, extend this file with their build/test commands and the cross-service contract points (auth, tenancy headers/claims, feature gating).