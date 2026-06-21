<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Cursor Cloud specific instructions

Turborepo monorepo with two runnable services (see `CLAUDE.md` for the full layout and standard commands):
- `@travel-ai/web` — Next.js frontend on port 3000.
- `@travel-ai/api` — Fastify backend on port 3001.

Notes:
- Env files: each app reads a local `.env`. Copy `apps/api/.env.example` → `apps/api/.env` and `apps/web/.env.example` → `apps/web/.env`. These are not committed and must exist before running.
- The `SERPAPI_API_KEY` is optional for development: when it is missing/invalid the API logs a warning and falls back to hardcoded static flight prices, so the full plan-a-trip flow works end-to-end with no secret.
- `npm run dev` (Turborepo) starts both services but renders an interactive TUI. To capture logs / run non-interactively, run each service's dev script on its own, e.g. `npm run dev --workspace=@travel-ai/api` and `npm run dev --workspace=@travel-ai/web`.
- No database — destination/hotel/holiday data is hardcoded; nothing else needs to be provisioned.
- Lint caveat (pre-existing, not an environment issue): `npm run lint` currently fails. The `apps/api` lint script (`eslint src`) has no eslint config or eslint dependency in that package, and `packages/config` exports `./eslint/*` but ships none. The web lint runs but reports pre-existing `react/no-unescaped-entities` errors. `npm run build` succeeds for both apps.
