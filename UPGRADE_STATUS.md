# Dependency Upgrade Campaign — 2026-10-25

Baseline (main @ 665bea4 + verify script): typecheck 0 errors · lint 0 errors / 4 warnings · build PASS · no test script.
Audit before: 40 advisories (5 critical, 21 high, 13 moderate, 1 low). Criticals are all `next` (<16.4.1 RCEs).

## Clusters
- framework: next, eslint-config-next, react, react-dom, @types/react(-dom), @clerk/nextjs, @tanstack/react-query, sharp override
- data: prisma, @prisma/client (5 → 7), ts-node/seed wiring
- forms: zod (3 → 4), @hookform/resolvers (3 → 6), react-hook-form, query-string (9 → 10), axios, uuid
- ui: tailwindcss (3 → 4), tailwind-merge (2 → 3), tailwindcss-animate, @radix-ui/*, lucide-react, postcss
- realtime: socket.io(-client), livekit-client, livekit-server-sdk, @livekit/*, zustand, immer
- tooling: eslint (9 → 10), typescript (5.9 → 7 / 6), @types/node

## Log (appended by cluster agents after every gate)
- [framework] 15:38 worktree installed + prisma generate; baseline verify (tsc/lint/build) on next 16.3.1 — PASS (0 tsc errors, 0 lint errors / 4 warnings)
- [ui] 15:38 baseline verify in wt-ui (after prisma generate; fresh worktree had no generated client) — PASS
- [forms] 15:38 pnpm install + bumped zod 4.6.7, @hookform/resolvers 6.0.0, react-hook-form 7.91.0, query-string 10.0.0, axios 1.20.0 (follow-redirects -> 1.16.1), uuid 14.0.3; gate (typecheck/lint, no build) — FAIL on typecheck (fresh worktree had no generated Prisma client; regenerating and re-checking)
- [tooling] 15:39 baseline verify in wt-tooling (after prisma generate; fresh worktree had no generated client) — PASS (tsc 0 errors, lint 0 errors/4 warnings, build PASS)
- [realtime] 15:40 socket.io + socket.io-client 4.8.3→4.8.4 (engine.io resolved 6.6.11, GHSA-2gc4-cqfq-p2gv cleared, no override needed); full verify — PASS (note: fresh worktree needed 'prisma generate' once before tsc/build passed)
- [data] 15:40 prisma 5.22→7.10.1 + adapter-pg + prisma-client generator + prisma.config.ts wired; verify --skip-build (install/tsc/lint) — PASS (0 tsc errors, 0 lint errors / 4 warnings)
- [framework] 15:41 bumped next 16.4.3, eslint-config-next 16.4.3, react/react-dom 19.3.1, @types/react(-dom) 19.3.0, @clerk/nextjs 7.9.20, react-query 5.104.5, sharp override ^0.35.5; full verify — PASS
- [framework] 15:41 committed 70cb301 on upgrade/framework; pnpm audit shows no remaining next/sharp advisories; next-themes held at 0.4.6 (already latest stable, only 1.0.0-beta newer) — DONE
- [ui] 15:42 gate 1: radix→latest, lucide-react 1.61.0, postcss 8.5.31 (+override), pnpm dedupe (cmdk's react-primitive 2.1.10→2.2.0) — PASS
- [realtime] 15:42 livekit-client 2.21.0→2.23.0, livekit-server-sdk 2.17.0→2.19.2 (no code changes needed; Track.Source / AccessToken.addGrant / toJwt unchanged); full verify — PASS
- [data] 15:42 full scripts/verify.sh (install/tsc/lint/build) on Prisma 7.10.1 — PASS
- [forms] 15:42 prisma generate restored typecheck (0 errors on bare bumps); zod 4 code migration in 6 modal schemas (message->error, z.nativeEnum->z.enum); FULL verify incl. build — PASS
- [forms] 15:43 committed zod migration (dbc027b); runtime check of migrated schemas OK (custom messages unchanged, Prisma enum accepted by z.enum, resolver 6 ok); all 6 packages upgraded, none held back — DONE, final full verify PASS
- [realtime] 15:43 zustand 5.0.15→5.0.16, immer 11.1.16→11.2.9 (store middleware chain unchanged); full verify — PASS. Cluster complete: 3 commits on upgrade/realtime, nothing held back; @livekit/components-react 2.9.24 and components-styles 1.2.0 already latest; auto-zustand-selectors-hook / simple-zustand-devtools not outdated
- [tooling] 15:45 eslint 9.39.5→10.13.0 + eslint-config-next pinned 16.4.3 (ships ESLint 10 parser addGlobals shim + fixupPluginRules; 16.3.1 crashed under ESLint 10) + pnpm overrides brace-expansion@^1→^1.1.21, @>=4→^5.0.12; js-yaml gone from tree — full verify PASS (lint 0 errors/4 warnings)
- [ui] 15:46 gate 2: tailwind 4.3.3 CSS-first (codemod + manual: tw-animate-css, uploadthing/tw/v4 + @source, container utility, dark variant, button cursor), tailwind-merge 3.7.0, components.json — PASS (0 tsc, 0 lint err/4 warn, build OK)
- [tooling] 15:47 @types/node 26.2.0→26.6.5 — full verify PASS
- [ui] 15:48 FINAL full verify on upgrade/ui (bd6aec9) — PASS; branch ready for merge (tailwind 4.3.3 CSS-first, tailwind.config.ts deleted)
- [data] 15:50 FINAL: upgrade/data @ 476dde3 (3 commits) — full verify PASS from clean generated/.next; prisma+@prisma/client 7.10.1, @prisma/adapter-pg 7.10.1, dotenv 18.0.9 added, ts-node removed; seed = prisma.config.ts migrations.seed "node prisma/seed.ts" (seed.ts does not exist in repo). DB-side action: none (no schema model changes; no implicit m-n/Bytes/FTS). NOT tested: live DB connection via pg adapter (no DB access by rule). Merge notes: package.json/pnpm-lock.yaml/.gitignore/eslint.config.mjs/tsconfig.json touched.
- [tooling] 15:50 typescript 7.0.2 attempt 1 (plain): tsc PASS, next build PASS (CLI checker), lint FAIL ('typescript-eslint does not support TS 7.0', peer <6.1.0, upstream issue #10940 tracks >=7.1), ts-node FAIL (ts.sys undefined — 7.0.2 ships no JS API, no lib/typescript.js, no tsserver) — FAIL
- [tooling] 15:51 typescript 7.0.2 attempt 2 (pnpm overrides '<pkg>>typescript: npm:@typescript/typescript6@6.0.2' for typescript-eslint pkgs + ts-node, exact and ^ range): overrides recorded in lockfile but peers still bind typescript@7.0.2, @typescript/typescript6 never resolved; lint still FAIL — rejecting TS 7, falling back to 6.0.3
- [tooling] 15:53 typescript 5.9.3→6.0.3 (fallback from 7.0.2): tsc 6.0.3, ts-node --transpile-only OK, next build type-checks via Next's tsc CLI runner — full verify PASS
- [tooling] 15:54 DONE — branch upgrade/tooling (base 8539f3e): eslint 10.13.0, eslint-config-next 16.4.3 (pinned), @types/node 26.6.5, typescript 6.0.3 (7.0.2 rejected: no JS API → typescript-eslint hard-fails, ts-node crashes); final full verify PASS; 3 commits, tree clean

## Result (main @ bbe9541)

Full `scripts/verify.sh` on main after every merge: install / typecheck / lint / build all PASS, lint 0 errors / 4 pre-existing warnings.
Audit: **40 advisories (5 critical, 21 high, 13 moderate, 1 low) → 0.**

### Upgraded
| Package | Old → New |
|---|---|
| next / eslint-config-next | 16.3.1 → 16.4.3 (pinned) |
| react / react-dom | 19.2.8 → 19.3.1 |
| @types/react / @types/react-dom | 19.2.x → 19.3.0 |
| @clerk/nextjs | 7.7.6 → 7.9.20 |
| @tanstack/react-query | 5.101.4 → 5.104.5 |
| prisma / @prisma/client | 5.22.0 → 7.10.1 (+ @prisma/adapter-pg 7.10.1, dotenv 18.0.9; ts-node removed) |
| zod | 3.25.76 → 4.6.7 |
| @hookform/resolvers | 3.10.0 → 6.0.0 |
| react-hook-form | 7.85.0 → 7.91.0 |
| query-string | 9.5.0 → 10.0.0 |
| axios | 1.19.0 → 1.20.0 |
| uuid | 14.0.1 → 14.0.3 |
| tailwindcss | 3.4.19 → 4.3.3 (+ @tailwindcss/postcss 4.3.3; tailwind.config.ts removed, CSS-first config in globals.css) |
| tailwindcss-animate → tw-animate-css | 1.0.7 → 1.4.0 |
| tailwind-merge | 2.6.1 → 3.7.0 |
| @radix-ui/* (10 packages) | → latest (avatar/dialog/popover 1.3.1, dropdown-menu 2.2.1, label 2.1.17, scroll-area 1.4.0, select 2.4.1, separator 1.2.0, slot 1.5.0, tooltip 1.4.1) |
| lucide-react | 1.31.0 → 1.61.0 |
| postcss (dev + override) | 8.5.26 → 8.5.31 |
| socket.io / socket.io-client | 4.8.3 → 4.8.4 (engine.io 6.6.11) |
| livekit-client | 2.21.0 → 2.23.0 |
| livekit-server-sdk | 2.17.0 → 2.19.2 |
| zustand | 5.0.15 → 5.0.16 |
| immer | 11.1.16 → 11.2.9 |
| eslint | 9.39.5 → 10.13.0 |
| typescript | 5.9.3 → 6.0.3 |
| @types/node | 26.2.0 → 26.6.5 |
| sharp (override) | ^0.35.3 → ^0.35.5 |
| new overrides | brace-expansion@^1 → ^1.1.21, brace-expansion@>=4 → ^5.0.12 |

### Held back — why we are staying
- **typescript 7.0.2** (staying on 6.0.3): TS 7.0.2 ships only the native `tsc` binary, no JS API (`require("typescript").createProgram` is undefined, no `lib/typescript.js`, no tsserver). `typescript-eslint@8.67` throws `Error: typescript-eslint does not support TS 7.0.` at load (peer `typescript >=4.8.4 <6.1.0`; upstream issue typescript-eslint#10940 targets ≥7.1), so `eslint .` fails hard; `ts-node` also breaks (`ts.sys` undefined). Routing TS 6 to those consumers via pnpm peer overrides did not take effect. Revisit when typescript-eslint supports TS 7.1+.
- **prisma 8.0.0-rc.27**: `latest` dist-tag is a release candidate; `@prisma/client` latest is 7.10.1. Stayed on the stable 7.10.1 pair.
- **next-themes 1.0.0-beta.0**: prerelease only; 0.4.6 is the latest stable.

### Things to check manually (not verifiable by build)
- **Prisma 7 runtime**: the client now goes through `@prisma/adapter-pg` (`src/lib/prismadb.ts`) instead of the Rust engine, reading `DATABASE_URL` from `prisma.config.ts`. The old `?pgbouncer=true&connect_timeout=10&pool_timeout=10` URL suffix was dropped (it was appended after an existing `?sslmode=require`, producing a malformed URL; the pg driver takes `connectionTimeoutMillis` instead). First `pnpm dev` should confirm queries work against Neon; if SSL errors appear, see the Prisma 7 guide (`ssl` option on `PrismaPg`).
- **No DB action was taken** and none is required: schema models are unchanged, no new migration. `prisma migrate dev` no longer runs `generate`/seed implicitly in Prisma 7; `postinstall` now runs `prisma generate`. The seed command moved to `prisma.config.ts` (`node prisma/seed.ts`; the file does not exist in the repo and never did).
- **Tailwind 4 visuals**: uploadthing dropzone styling, dialog/dropdown/sheet animations (tw-animate-css), dark mode (`@custom-variant dark`), borders (now solely from `* { border-color: hsl(var(--border)) }`), hover styles no longer fire on touch devices (v4 default). Button `cursor: pointer` was restored in `@layer base`.
- **zod 4**: user-facing error strings in the modals are unchanged; default messages for the two bare `z.string().min(1)` chat schemas changed wording but are never rendered.

---

# Dependency Upgrade Campaign — 2026-12-06/07

Branch `chore/deps-2026-12`, single branch (drift was mostly patch/minor, no cluster worktrees).
Baseline: `pnpm audit` 17 advisories (1 critical, 6 high, 10 moderate); `scripts/verify.sh` typecheck PASS,
lint PASS, **build FAIL** — next 16.4.3 refuses to build on its own security gate.

## Result
- `pnpm audit`: **17 advisories → 0** (`No known vulnerabilities found`).
- `scripts/verify.sh`: install / typecheck / lint / build all **PASS** (test SKIPPED, no test script).
- `pnpm outdated`: only `typescript` and `prisma` remain, both deliberately held (below).
- Browser end-to-end on the upgraded stack: **7/7 steps PASS**, 0 console / page / HTTP errors.

### Upgraded
| Package | Old → New |
|---|---|
| next / eslint-config-next | 16.4.3 → 16.5.0 (pinned) |
| @clerk/nextjs | 7.9.20 → 7.12.0 |
| @tanstack/react-query | 5.104.5 → 5.108.6 |
| axios | 1.20.0 → 1.22.0 |
| eslint | 10.13.0 → 10.16.0 |
| @hookform/resolvers | 6.0.0 → 7.0.12 |
| react-hook-form | 7.91.0 → 7.93.0 |
| livekit-client | 2.23.0 → 2.26.2 |
| livekit-server-sdk | 2.19.2 → 2.20.1 |
| @livekit/components-react | 2.9.24 → 2.9.26 |
| lucide-react | 1.61.0 → 1.88.0 |
| zustand | 5.0.16 → 5.1.0 |
| immer | 11.2.9 → 11.2.14 |
| tailwindcss / @tailwindcss/postcss | 4.3.3 → 4.3.5 |
| postcss (dev + override) | 8.5.31 → 8.5.34 |
| @radix-ui/* (11 packages) | patch bumps (avatar/dialog/popover 1.3.2, dropdown-menu 2.2.2, label 2.1.18, scroll-area 1.4.1, select 2.4.2, separator 2.1.2, slot 1.5.1, tooltip 1.4.2) |
| @types/node | 26.6.5 → 26.6.11 |
| @types/react | 19.3.0 → 19.3.3 |
| dotenv | 18.0.9 → 18.0.10 |
| sharp (override) | ^0.35.5 → ^0.35.6 |
| new overrides | @effect/platform ^0.97.2, effect ^3.22.6, cross-spawn ^7.1.2, engine.io ^6.6.13, ws ^8.23.1 |

### Held back — why we are staying
- **typescript 7.0.2** (staying 6.0.3): still no JS API, `typescript-eslint` hard-fails on it (same reason as the previous campaign).
- **prisma 8.0.0-rc.40**: `latest` dist-tag is a prerelease; `@prisma/client` stable is 7.10.1. Stayed on the stable pair.

## Regression found and fixed: Next 16.5 hydrates on `document`

next 16.5 hydrates the app into `document` (16.4 used a different container). React marks a container as
"already listening" the first time any root is created on it, so the module-scope
`mountStoreDevtool("store", useStore)` in `src/store/store.ts` — which creates a React root on a `<div>`
during module init, *before* hydration — made React believe `document` was already listening. The app root
then skipped `listenToAllSupportedEvents(document)` entirely: **every client interaction silently died**
(no click listeners anywhere; theme toggle, dropdowns, modals, chat submit all no-ops), with no console error.

Fix: `src/components/store-devtools.tsx` mounts the panel from a `useEffect` (post-hydration, dev only,
double-mount guarded) and `layout.tsx` renders it; the module-scope call and its import were removed from
`store.ts`. Verified by CDP: `document` regains its delegated `click` listeners and the flow below works.

## Browser end-to-end (Playwright + system Chrome, `http://localhost:3000`)
Script: `/tmp/opencode/e2e/full-flow.mjs`; artifacts in `/tmp/opencode/e2e/full/`.

| Step | Result |
|---|---|
| session valid (lands inside the app) | PASS |
| server image uploaded via UploadThing (manual-mode dropzone) | PASS |
| server created and present in the rail | PASS |
| `general` channel loaded | PASS |
| message appears live over socket (no reload) | PASS |
| message persists after reload | PASS |
| `/api/uploadthing` router responds 200 | PASS |

0 console errors, 0 page errors, 0 HTTP >= 400. One dev-only Next instrumentation error is ignored
(`performance.measure ... 'ServerIdPage' cannot have a negative time stamp` on client navigation).

Notes:
- Clerk dev instance is at its **500-user cap** (`user_quota_exceeded`), so no new test account could be
  created; the run used a Clerk `sign_in_token` for the existing test account instead.
- The E2E wrote real rows to the dev DB: 2 `Server`s (with UploadThing images, `general` channel, ADMIN
  member) and 2 `Message`s. Verified with read-only SQL afterwards; nothing was deleted.
- UploadThing was exercised at runtime end to end (config, presign, ingest, `onClientUploadComplete`), which
  also proves the `@effect/platform` 0.90.3 → 0.97.2 override does not break `uploadthing@7.7.4`.
