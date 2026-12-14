# improv-app — Personal Life OS

An online-only, single-owner **web/PWA** that records where time actually goes and helps
decide how to allocate limited capacity. It is the successor to *Personal Time OS v2*.

The repository currently holds the **approved functional specification** plus a
**Stage 0 project scaffold** (Vite + React + TypeScript + Supabase). No domain features
have been implemented yet — see [Build order](#build-order).

---

## Specification (source of truth)

Everything the app must do lives in [`docs/`](docs/). Read them in order:

| # | File | Scope |
|---|---|---|
| 00 | [README](docs/00_README.md) | Spec index, normative language, precedence, guardrails |
| 01 | [Product scope](docs/01_PRODUCT_SCOPE.md) | Purpose, requirements, R1/R2/R3 release scope, non-goals |
| 02 | [Domain model](docs/02_DOMAIN_MODEL.md) | **Entities, fields, invariants, time semantics, service boundaries** |
| 03 | [Commitments & roles](docs/03_COMMITMENTS_AND_ROLES.md) | Lifecycle, deactivation, targets, inventory |
| 04 | [Goals, milestones & tasks](docs/04_GOALS_MILESTONES_AND_TASKS.md) | Task state machine, goals, delegation, recurrence |
| 05 | [Priority & capacity](docs/05_PRIORITY_AND_CAPACITY.md) | Weekly capacity, priorities, seasons, what-if |
| 06 | [Planning & scheduling](docs/06_PLANNING_AND_SCHEDULING.md) | Week/day plans, blocks, obligations, reconciliation |
| 07 | [Time tracking](docs/07_TIME_TRACKING.md) | **Timer state machine, switch/stop, manual entry, corrections** |
| 08 | [Life accounting](docs/08_LIFE_ACCOUNTING_AND_HISTORY.md) | **Interval sweep, unknown/conflicting time, history queries** |
| 09 | [Analytics](docs/09_ANALYTICS_AND_DECISION_SUPPORT.md) | Metric definitions, observations, report lifecycle |
| 10 | [Daily & weekly review](docs/10_DAILY_WEEKLY_REVIEW.md) | Review rituals, snapshots, actions |
| 11 | [Personal workflows](docs/11_GATE_AND_PERSONAL_WORKFLOWS.md) | GATE, college, internship, TARSR, skills, personal |
| 12 | [Background processes](docs/12_BACKGROUND_PROCESSES.md) | Job catalog, lifecycle, notifications, PWA lifecycle |
| 13 | [Architecture](docs/13_ARCHITECTURE_ONLINE_PWA.md) | **Online PWA, atomic commands, RLS, one-active-session invariant** |
| 14 | [Security & data](docs/14_SECURITY_SETTINGS_AND_DATA.md) | Auth, authorization, privacy, export, migration |
| 15 | [End-to-end workflows](docs/15_END_TO_END_WORKFLOWS.md) | Ten integrated scenarios W-01…W-10 |
| 16 | [Acceptance & testing](docs/16_ACCEPTANCE_AND_TESTING.md) | Traceability matrix AT01…AT60, invariants, release gates |
| 17 | [Build order & decisions](docs/17_BUILD_ORDER_AND_DECISIONS.md) | **Stage plan, decisions D01–D20, handoff checklist** |

> **New to this repo?** Read [`AGENT_MAP.md`](AGENT_MAP.md) first — it is a single
> index that maps every task to the exact file and section, and it tells you when to
> query the knowledge graph instead of re-reading the docs.

### Spec precedence

- `02` governs data contracts · `07`–`08` govern time semantics · `13` governs server
  persistence and request handling · `17` records overrides.
- Owner-approved v3.1 decisions **override** any older instruction: online-only, one
  canonical Supabase database, fixed **Monday–Sunday** weeks, no local-first storage,
  no sync engine, no native app.

### Quick model

```
Commitment → optional Role → Goal → optional Milestone → Task → WorkSession
```

Plans are *intentions*; sessions are *observed* activity. Time is not task completion.
All analytics separate **known / unknown / conflicting** time. A weekly budget is a
constraint, not a score.

---

## Tech stack

| Layer | Choice | Spec reference |
|---|---|---|
| Client | React 19 + TypeScript + Vite | `docs/13` X-01 |
| Server state | TanStack Query (in-memory cache only) | `docs/13` X-03 |
| Transient UI state | Zustand (optional) | `docs/13` X-01 |
| Backend | Supabase — Auth + PostgreSQL + RLS | `docs/13`, `docs/14` |
| Writes | Transactional RPCs with command receipts | `docs/13` X-02 |
| Delivery | Responsive PWA (manifest, HTTPS, installable) | `docs/12` B-04 |

Deliberately **absent**: local-first storage, IndexedDB business data, offline write
queues, sync/merge engines, native targets, collaboration, AI-generated tasks.

---

## Getting started

```bash
npm install
cp .env.example .env      # then fill in real values
npm run dev               # http://localhost:5173
```

### Environment

| Variable | Where it may appear | Purpose |
|---|---|---|
| `VITE_SUPABASE_URL` | browser bundle | Project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | browser bundle | Public key; RLS is mandatory |
| `SUPABASE_SECRET_KEY` | **server/CLI only** | Migrations and admin scripts |

`.env` is gitignored. **Never** prefix a secret with `VITE_`, never commit it, never log
it (`docs/14` X-08). `.env.example` carries placeholders only.

### Supabase

Project **improv-app** (`juqxkbetteivkecggwkp`), Supabase Auth + PostgreSQL.

```bash
# Schema + RLS migrations live in supabase/migrations/
npx supabase link --project-ref juqxkbetteivkecggwkp   # needs a Supabase access token
npx supabase db push                                   # apply migrations

# or local stack
npx supabase start
```

If the CLI is not linked, paste any file from `supabase/migrations/` into the
Dashboard → SQL Editor.

**Applied so far:** `20261214000000_bootstrap_owner_rls.sql` — `updated_at` /
`revision` triggers, `current_owner_id()` helper, `owner_settings` table, owner-only
RLS policies, and first-sign-in provisioning. It establishes the pattern every later
table must copy; it does not implement domain features.

**Owner account:** exactly one, provisioned in the Supabase dashboard or an admin
script. No in-app registration, invitations or social login (`docs/14` X-08).

---

## Scripts

| Command | Action |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | `tsc -b && vite build` |
| `npm run lint` | oxlint |
| `npm run preview` | Preview the production build |
| `npm run graph:build` | Build/refresh the knowledge graph (graphify) |
| `npm run graph:update` | Incremental graph refresh after edits |
| `npm run graph:query -- "<question>"` | Traverse the graph instead of reading docs |
| `npm run db:push` | Apply Supabase migrations |
| `npm run db:start` | Start the local Supabase stack |

---

## Repository layout

```
improv-app/
├── AGENT_MAP.md          ← start here if you are an AI coding agent
├── README.md             ← this file
├── docs/                 ← approved specification (00–17), the source of truth
├── supabase/
│   ├── config.toml       ← CLI project config (single owner, no signup)
│   └── migrations/       ← checked-in SQL, RLS enforced
├── src/
│   ├── lib/supabase.ts   ← canonical browser client
│   ├── main.tsx          ← QueryClient (no persistence, no mutation replay)
│   └── App.tsx           ← bootstrap shell, deliberately not a product screen
├── graphify-out/         ← knowledge graph: graph.json, GRAPH_REPORT.md, graph.html
└── .env.example          ← environment contract
```

---

## Build order

Spec: [`docs/17_BUILD_ORDER_AND_DECISIONS.md`](docs/17_BUILD_ORDER_AND_DECISIONS.md)

| Stage | Work package | Completion gate |
|---|---|---|
| **0** | Decisions, schema contracts, fixed account, test fixtures ← **you are here** | Owner approves correction/timezone policy |
| 1 | Schema/RLS, web foundation, domain services, commitments/roles/tasks | Online CRUD + server validation tests pass |
| 2 | Timer, manual entry, correction overlay, interval projection, history | Recovery, overlap, midnight, audit tests pass |
| 3 | Capacity, targets, plans, analytics, review | Snapshot, versioning, coverage tests pass |
| 4 | Command hardening, fresh-browser recovery, PWA install, privacy | **R1 release gate** |
| 5 | Goals, inventory, delegation, recurrence, seasons, GATE tracking | R2 migrations + feature tests |
| 6 | Trends, richer reviews, reminders/export | R2 regression |
| 7 | Optional web enhancements (e.g. realtime refetch) | Core tests stay green |

Build **vertical slices with domain tests** before adding modules. Do not design
screens during a stage that has not reached its gate.

### Open decisions

`D03` (append-only time correction) and `D11` timezone semantics still need owner
approval — `docs/17` §3. `D02`, `D07` and Monday-start in `D11` are already approved
and override older specs.

---

## Testing

- Unit: validators, interval projection, capacity, date boundaries, analytics.
- Integration: disposable PostgreSQL/Supabase, real transactional RPCs, an
  unauthorized test user, deterministic clocks, two connected browsers.
- Traceability matrix `AT01`–`AT60` in [`docs/16`](docs/16_ACCEPTANCE_AND_TESTING.md).
- Never run destructive tests against production data.

Core invariant worth memorising:

> `attributed + provisional + conflicting + unknown == elapsed`, always,
> for any range and timezone.

---

## Knowledge graph (graphify)

The docs are also indexed as a queryable graph so agents can pull only the slice they
need instead of loading whole files.

```bash
npm run graph:build                       # rebuild from scratch
npm run graph:update                      # incremental (code-only changes, no LLM)
npm run graph:query -- "how does a timer switch stay atomic"
npm run graph:path -- "WorkSession" "CommandReceipt"
npm run graph:explain -- "SessionCorrection"
```

Outputs land in `graphify-out/`:

| File | Use |
|---|---|
| `graph.json` | raw graph — feed to `graphify query/path/explain` |
| `GRAPH_REPORT.md` | audit report: god nodes, surprising connections, suggested questions |
| `graph.html` | interactive visualisation (gitignored, regenerable) |

Every edge is tagged `EXTRACTED` / `INFERRED` / `AMBIGUOUS`, so you always know what
the spec states versus what the graph inferred.

---

## Guardrails

From [`docs/00`](docs/00_README.md) and [`docs/01`](docs/01_PRODUCT_SCOPE.md):

- Facts before advice — never invent activity, targets, syllabi or time logs.
- Suggestions never mutate commitments, create tasks or complete work on their own.
- No XP, streaks, badges, rankings or composite productivity scores.
- Unknown time is not wasted time; it is never judged.
- Sleep, rest and personal time are valid activities.
- Preserve original records; audit every correction.
- No collaboration, calendar integration, surveillance or gamification.
- Keep secrets out of the repo and out of the client bundle.
