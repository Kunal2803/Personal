@AGENTS.md

# Travel AI — Monorepo

## Structure
- `apps/web` — Next.js 16 frontend (port 3000)
- `apps/api` — Fastify backend (port 3001)
- `packages/types` — shared TypeScript types
- `packages/utils` — shared pure logic (ranking, date-windows, days-off)
- `packages/ui` — shared React components
- `packages/config` — shared tsconfig and eslint configs

## Commands
- `npm run dev` — start all apps in parallel (Turborepo)
- `npm run build` — build all apps
- `npm run lint` — lint all apps

## Key Rules
- All Amadeus API calls must use the rate limiter in `apps/api/src/lib/amadeus-client.ts`
- Amadeus dedup: always use `place_id`, not `rate_code`
- Types shared between frontend and backend live in `packages/types`
- Business logic (ranking, scoring, date windows) lives in `packages/utils`
- Never put business logic in `apps/web/src/app/` — pages are thin, they call utils or the API

## Architecture Decisions
- Turborepo monorepo chosen for scalability and boilerplate reuse
- Fastify backend kept separate so mobile/admin apps can consume the same API
- No database for MVP — Amadeus + hardcoded destination data
- Hotel prices hardcoded per city (city centre + outside centre) for MVP
- Luxembourg public holidays hardcoded in `packages/utils/src/holidays.ts`
