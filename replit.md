# Priyam’s Island Adventure

A personal island gift from Baba with beach-themed English activities and a sandcastle to decorate.

The setting is inspired by The Bahamas, where the intended player dreams of visiting and building a sandcastle. It is a make-believe island, not an accurate map of a real island. Keep the title “Priyam’s Island Adventure.”

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

_Populate as you build — short repo map plus pointers to the source-of-truth file for DB schema, API contracts, theme files, etc._

## Architecture decisions

- Keep the gift app browser-only: the user explicitly requested localStorage, no login, backend, external AI APIs, paid integrations, ads, or analytics.
- Retain the exact gift message and prioritize immediate free sandcastle building. The intended player is seven years old; use gentle retries without penalties or timers.

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Failed or incompatible save loads must block play and writes, not silently start a fresh island. Preserve the original stored value for inspection or retry.
- Keep automated checks isolated: unit tests use private in-memory storage; browser tests use separate browser contexts. Never seed user completion or purchases to make verification pass; earn browser-test progress through normal play.
- Browser saves belong to the exact origin and browser context. Preview and published addresses have separate saves; do not promise automatic transfer between them.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
