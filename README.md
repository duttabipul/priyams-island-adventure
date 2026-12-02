# Priyam’s Island Adventure

A playable personal gift from Baba to Priyam: a make-believe island inspired by
The Bahamas, where learning beach words earns shells for a first sandcastle.
The illustration is not an accurate map of a real island.

**Live demo:** [priyam-island.replit.app](https://priyam-island.replit.app)

## Features

- An illustrated gift envelope and a personal letter from Baba, which can be
  reopened at any time.
- A tropical island with original SVG artwork, gentle animations, and
  reduced-motion support.
- Twelve English activities for a seven-year-old: picture matching,
  missing-word questions, and sentence building.
- Gentle hints and unlimited retries, without timers or penalties.
- One shell for each activity’s first completion; replaying never adds shells.
- A free starter castle and six decorations costing two shells each.
- A Shell shop that keeps all six decorations visible, marking purchases
  **Owned ✓**.
- Tap-to-place building, free reuse of owned pieces from **My pieces**, and a
  tool for clearing placement spots.
- A completion celebration, a compact mobile-friendly home screen, and a
  settings panel with an explicitly confirmed reset.

The island app runs entirely in the browser. It does not require a database,
login, API keys, paid integrations, external AI APIs, ads, or analytics.
Google Fonts supplies the display/body fonts when available; fallback fonts
remain available.

## Saved progress

Progress is stored in this browser’s `localStorage` under
`priyams-island-progress-v1`. This includes completed activities, unlocked
pieces, placements, and whether the gift has been opened. The shell balance
is calculated from completed activities and purchases.

- Saves belong to the exact website origin and browser context.
- **Preview, localhost, and the published demo have separate saves.**
  Progress does not transfer automatically between addresses, devices,
  browser profiles, or private browsing sessions.
- Loading an unchanged save does not rewrite it.
- An unreadable or incompatible save pauses play and saving, preserving the
  original value. **Try loading again** retries the read.
- Save guards reject stale-tab writes and accidental progress regression.
- Browser data deletion or browser storage eviction can still remove a save;
  there is no server-side backup or cross-device sync.

## Technology and repository layout

The product is a React 19 + TypeScript + Vite app with Tailwind CSS, SVG artwork,
and accessible Radix dialogs, organized in a pnpm workspace.

```text
artifacts/priyams-island/       Browser app and static assets
  src/components/             Island, gift, activities, and builder UI
  src/lib/game.ts             Activity rules, purchases, placements, save guards
  src/lib/island-copy.ts      Gift letter and Bahamas setting copy
  src/lib/*.test.ts           Isolated Node.js unit/regression tests
artifacts/api-server/         Workspace API scaffold; not needed by the island
artifacts/mockup-sandbox/     Design-preview scaffold; not needed by the island
lib/                          Shared workspace scaffolding
```

The API/database scaffolding is retained from the workspace template. The
island app does not call it, so no `DATABASE_URL` or `SESSION_SECRET` is needed
to run the island on its own.

## Requirements

- **Node.js 24** (the tests use Node’s built-in TypeScript support).
- **pnpm 10**, tested with **10.26.1**.
- **Linux x64** for the setup as committed. The workspace’s
  `pnpm-workspace.yaml` intentionally excludes native tool binaries for other
  platforms. macOS, Windows, and other architectures need those platform
  overrides reviewed before installing.

Run all commands below from the repository root. Environment-variable syntax
in the local commands assumes a POSIX shell.

## Local setup

```sh
git clone https://github.com/duttabipul/priyams-island-adventure.git
cd priyams-island-adventure
pnpm install --frozen-lockfile
```

Start just the island app:

```sh
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/priyams-island run dev
```

Open <http://localhost:5173>. Both `PORT` and `BASE_PATH` are required by
`vite.config.ts`; no `.env` file or credentials are necessary.

For a fresh clone, build the shared TypeScript declarations before checking
the app:

```sh
pnpm run typecheck:libs
pnpm --filter @workspace/priyams-island run typecheck
```

The root `pnpm run typecheck` additionally checks the other workspace packages.

### Working in Replit

Use the existing **artifacts/priyams-island: web** workflow. It provides the
port and base path automatically. There is no root-level `pnpm dev` script;
the API and design-preview workflows are not required for island gameplay.

## Tests

```sh
node --test artifacts/priyams-island/src/lib/*.test.ts
```

The tests cover activity answers, one-time shell rewards, purchase accounting,
free placement/reuse, save restoration, failed-load protection, stale saves,
and the requested gift copy.

Unit tests use private, in-memory storage, not browser storage. Browser
verification must use a separate test browser context and earn progress by
normal play, not by seeding completions or purchases in someone’s save.

## Production build and local preview

```sh
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/priyams-island run build
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/priyams-island run serve
```

The static build is written to `artifacts/priyams-island/dist/public`.
For another static host, serve that directory and route unknown paths to
`index.html`. Replit’s artifact configuration already declares this output
and fallback.

Building or pushing this repository is not the same as publishing the Replit
app. A new origin will start with its own browser save.

## Credentials and generated files

Do not commit `.env` files, private keys, credentials, `node_modules`, or build
outputs. Repository ignore rules cover these files; deployment ignore rules
also exclude local credentials. If a secret ever enters Git history, removing
it in a later commit is insufficient: revoke/rotate it and review history
before pushing.

Gitleaks is included as a Replit development tool. With Gitleaks installed,
repeat the history and staged-change checks before pushing:

```sh
gitleaks git --log-opts="--all --full-history" --ignore-gitleaks-allow --redact=100
gitleaks git --pre-commit --staged --ignore-gitleaks-allow --redact=100
```
