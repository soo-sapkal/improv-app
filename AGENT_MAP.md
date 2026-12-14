# AGENT_MAP — where to look for what

> **Purpose:** one file, read once, that lets any AI coding agent navigate this repo
> without loading it. Pair it with the graphify knowledge graph to answer most
> questions from a slice instead of a whole file.
>
> **Read this file fully (≈300 lines). Then read nothing else unless the table below
> tells you to.** When a single file will not do, query the graph first.

---

## 1. What this repo is (6 lines)

`improv-app` = **Personal Life OS**, a single-owner, online-only React/TS/Vite PWA on
Supabase that records real time against life commitments and reports
known/unknown/conflicting time. The repo is at **Stage 0**: the approved spec is
complete, the scaffold exists, **no domain features are implemented**. The spec is the
source of truth; code must conform to it, never the reverse.

---

## 2. Operating rules for agents

1. **`docs/` is normative.** Code that contradicts `docs/` is a bug in the code.
2. **Read the minimum.** Use §4 to find the exact file *and section*; do not skim whole files.
3. **Query the graph before reading** when the question is relational ("what does X
   affect", "how does X reach Y") — see §8.
4. **Never invent data.** No seeded time logs, targets, syllabi, exam dates or
   "example" activity presented as real (`docs/00` guardrails).
5. **Never build ahead of the stage gate** in §7.
6. **Precedence:** `02` = data contracts · `07`–`08` = time semantics · `13` = server
   persistence/requests · `17` = overrides. Owner-approved v3.1 decisions beat anything older.

---

## 3. Directory map

| Path | What it is | Touch it when |
|---|---|---|
| `docs/00`–`docs/17` | **The specification.** 18 files, ordered. | Almost always — this is the real work |
| `supabase/migrations/` | Checked-in SQL: schema, RLS, triggers | Stage 1+ schema work |
| `supabase/config.toml` | CLI config; single owner, signup disabled | Auth/storage/realtime config |
| `src/lib/supabase.ts` | The one canonical browser client | Client setup, env validation |
| `src/main.tsx` | QueryClient: in-memory cache, no mutation replay | Cache/retry policy questions |
| `src/App.tsx` | Bootstrap shell only — **not a product screen** | Replacing with real routes later |
| `src/vite-env.d.ts` | Typed env contract; secret key deliberately absent | Adding a public env var |
| `.env` / `.env.example` | Secrets / placeholders (`.env` is gitignored) | New configuration |
| `graphify-out/` | Knowledge graph: `graph.json`, `GRAPH_REPORT.md` | §8 |
| `README.md` | Human-facing overview, setup, scripts | Onboarding |
| `AGENT_MAP.md` | **This file** | Navigation |

There is **no** `src/features/`, `src/pages/`, `src/components/`, tests, or CI yet.
Do not assume they exist.

---

## 4. Task → source lookup

**Domain / behaviour**

| I need to know… | Open | Section |
|---|---|---|
| What an entity's fields/invariants are | `docs/02` | §1 entity catalog, §2 relationships |
| How time is measured (intervals, timezone, weeks) | `docs/02` | §4 time semantics |
| Where a service/command lives | `docs/02` | §5 service boundaries |
| Indexes, validation, no-hard-delete rules | `docs/02` | §6 |
| Commitment create/deactivate/reactivate | `docs/03` | C-01 |
| Roles, `No role` subtotal, role targets | `docs/03` | C-02, C-05 |
| The suggested commitment seed list | `docs/03` | C-04 |
| Task state machine, overdue, delete/tombstone, move | `docs/04` | T-01 |
| Goals, milestones, progress modes | `docs/04` | T-02 |
| Delegation do/delegate/review/defer | `docs/04` | T-03 |
| Recurring templates, idempotent occurrences | `docs/04` | T-04 |
| Weekly capacity math, over-allocation, approval block | `docs/05` | P-01 |
| Priorities and suggested ordering | `docs/05` | P-02 |
| Seasons | `docs/05` | P-03 |
| Weekly plan workflow + approval/versioning | `docs/06` | P-06 |
| Day plans, blocks, conflicts, cross-midnight split | `docs/06` | P-07 |
| Recurring obligations and exceptions | `docs/06` | P-08 |
| Starting a timer from a plan | `docs/06` | P-09 |
| Planned-vs-actual attribution | `docs/06` | P-10 |
| **Timer state machine, atomic start/switch/stop** | `docs/07` | S-01 |
| Long-running timer, recovery after app kill | `docs/07` | S-02 |
| Manual/backdated entry rules | `docs/07` | S-03 |
| **Correction model: replace/exclude/restore** | `docs/07` | S-04 |
| Overlap, duplicates, split workflow | `docs/07` | S-05 |
| Day timeline, capacity-to-date | `docs/08` | H-01 |
| **Interval sweep algorithm (the core)** | `docs/08` | H-02 |
| Unknown time and gap handling | `docs/08` | H-03 |
| History query predicates | `docs/08` | H-04 |
| Reporting timezone, DST | `docs/08` | H-05 |
| What recomputes after a correction | `docs/08` | H-06 |
| Metric definitions (attainment, coverage, variance…) | `docs/09` | A-02 table |
| Range presets and filters | `docs/09` | A-01 |
| Deterministic observations, no scoring | `docs/09` | A-05 |
| Report `as_of`, caching, invalidation | `docs/09` | A-06 |
| Morning / end-of-day / weekly review | `docs/10` | R-01…R-04 |
| Review snapshots and staleness | `docs/10` | R-03, R-05 |
| GATE, college, internship, TARSR, skills workflows | `docs/11` | G-01…G-07 |
| Background job catalog + guarantees | `docs/12` | §2 table |
| Job lifecycle, retries, no worker bypass | `docs/12` | B-02 |
| Notifications | `docs/12` | B-03 |
| PWA/service-worker caching limits | `docs/12` | B-04 |

**Architecture / security**

| I need to know… | Open | Section |
|---|---|---|
| Stack choice and what is forbidden | `docs/13` | X-01 |
| **Atomic command + command receipt (idempotency)** | `docs/13` | X-02 |
| Query/refresh/cache rules | `docs/13` | X-03 |
| Revisions, stale-write conflicts | `docs/13` | X-04 |
| **Exactly one active session per owner** | `docs/13` | X-05 |
| Fresh-browser recovery | `docs/13` | X-06 |
| "Not saved" vs "outcome uncertain" | `docs/13` | X-07 |
| Auth: single owner, no signup | `docs/14` | X-08 |
| RLS + server-side validation | `docs/14` | X-09 |
| Settings/preferences | `docs/14` | X-10 |
| Browser storage prohibitions | `docs/14` | X-11 |
| Export/backup | `docs/14` | X-13 |
| Legacy migration | `docs/14` | X-14 |

**Delivery**

| I need to know… | Open | Section |
|---|---|---|
| Ten end-to-end scenarios to test against | `docs/15` | W-01…W-10 |
| Acceptance IDs, property tests, DoD | `docs/16` | §2 matrix, §3, §5 |
| Build stages and completion gates | `docs/17` | §1 table |
| **Decisions D01–D20 and their approval status** | `docs/17` | §3 |
| Legacy v2 ID mapping | `docs/17` | §2 |
| Unknown inputs, handoff checklist | `docs/17` | §4, §5 |

---

## 5. ID glossary (decode before searching)

| Prefix | Meaning | Example |
|---|---|---|
| `C-` | Commitment/role requirement | C-01 lifecycle |
| `T-` | Task/goal/delegation requirement | T-01 task lifecycle |
| `P-` | Priority/capacity/planning requirement | P-06 weekly plan |
| `S-` | Session/timer/correction requirement | S-01 state machine |
| `H-` | History/accounting requirement | H-02 interval sweep |
| `A-` | Analytics requirement | A-02 metric table |
| `R-` | Review requirement | R-04 weekly review |
| `G-` | Personal workflow (GATE/college/…) | G-01 GATE |
| `B-` | Background process | B-01 coordinator |
| `X-` | Architecture/security | X-05 one active session |
| `D` | Decision in `docs/17` §3 | D03 corrections |
| `AT` | Acceptance test in `docs/16` | AT20 timer switch |
| `W` | End-to-end workflow in `docs/15` | W-05 forgot timer |
| `R1/R2/R3` | Release slice — R1 = first useful release | |

**Release scope:** R1 = commitments, tasks, planning, timer, history, basic analytics,
review, PWA. R2 = goals, milestones, delegation, recurrence, seasons, study records,
trends, reminders, export. R3 = optional web extras only. *R1 must not depend on R2 for
accurate time accounting.*

---

## 6. Hard invariants — never violate

- `attributed + provisional + conflicting + unknown == elapsed` for every range.
- **One** active `WorkSession` per owner, enforced by a partial unique index + owner
  lock; switch closes old and opens new at the **same server instant**.
- Raw completed session fields are **immutable**; changes go through an append-only
  correction (`replace` / `exclude` / `restore`) with a reason.
- Duration = `end − start`, never an incrementing counter; **never** negative.
- Every significant write carries a client-generated `commandId`; the server stores a
  `command_receipt`. Same ID → same result; different payload → reject.
- Weeks start **Monday**, not configurable. Civil dates use the reporting timezone.
- Half-open intervals `[start, end)`. Cross-midnight **sessions** stay one row;
  cross-midnight **plan blocks** are split.
- Plans are intentions; sessions are observations. Clock, plan expiry and due dates
  never complete a task or stop a timer.
- Role time is a subset of root — never summed together.
- Tombstones, not hard deletes, for tasks; never hard-delete completed sessions,
  roles, commitments or finalized reviews.
- Client validation is convenience; **the backend owns every invariant** (RLS + RPC).
- No XP, streaks, badges, rankings, productivity scores, or judgment of unknown time.

## 6b. Secrets

- `.env` is gitignored; only `VITE_*` reaches the browser.
- `SUPABASE_SECRET_KEY` must never be imported from `src/`, logged, or committed.
- No service-role key anywhere in the client bundle (`docs/14` X-08/X-09).

---

## 7. Build stage gates (`docs/17` §1)

| Stage | Scope | Gate |
|---|---|---|
| **0** | Decisions, schema contracts, fixtures — **current** | Owner approves D03 correction policy + timezone |
| 1 | Schema/RLS, domain services, commitments/roles/tasks | Online CRUD + server validation tests pass |
| 2 | Timer, manual entry, corrections, projection, history | Recovery/overlap/midnight/audit tests pass |
| 3 | Capacity, targets, plans, analytics, review | Snapshot/version/coverage tests pass |
| 4 | Command hardening, recovery, PWA, privacy | **R1 release gate** |
| 5 | Goals, delegation, recurrence, seasons, GATE records | R2 migrations + tests |
| 6 | Trends, reviews, reminders/export | R2 regression |
| 7 | Optional web enhancements | Core tests stay green |

**Open decisions:** `D03` (append-only corrections) and `D11` timezone semantics await
owner approval. `D02`, `D07`, Monday-start are approved and override older docs.

---

## 8. Graphify protocol (token saver)

A knowledge graph of this repo is built at `graphify-out/`. Use it **instead** of
reading `docs/` when the question is relational, partial, or cross-cutting.

```bash
npm run graph:query -- "<question>"            # BFS: what is X connected to?
npm run graph:query -- "<question>" -- --dfs   # DFS: how does X reach Y?
npm run graph:query -- "<question>" -- --budget 800   # cap output tokens
npm run graph:path    -- "WorkSession" "CommandReceipt"
npm run graph:explain -- "SessionCorrection"
```

| Read whole file… | When |
|---|---|
| `docs/02`, `docs/07`, `docs/08`, `docs/13` | You are **implementing** that contract |
| `docs/16` | You are writing tests for an `AT` ID |
| `docs/17` | You are starting a stage or resolving a decision |
| anything else | Prefer a graph query + the §4 section pointer first |

Graph artefacts:

- `graphify-out/graph.json` — 166 nodes / 295 edges / 14 communities. Every edge tagged
  `EXTRACTED` (89%), `INFERRED` (11%) or `AMBIGUOUS` (0%). **Trust `EXTRACTED` as
  spec-backed; treat `INFERRED` as a hint and verify against `docs/` before acting on it.**
- `graphify-out/GRAPH_REPORT.md` — god nodes, surprising connections, suggested questions.
- `graphify-out/graph.html` — interactive view.

Measured on this corpus: **~2.4× fewer tokens per query** than reading the docs naively
(`graphify benchmark`).

Refresh after changing docs or code:

```bash
npm run graph:update      # incremental, code-only changes need no LLM
npm run graph:build       # full rebuild
```

If `graphify-out/graph.json` is missing, rebuild it before falling back to bulk reads.

---

## 9. Definition of done for any change

1. Matches the cited `docs/` section (name it in the commit/PR).
2. Server-side invariant + RLS, not just client validation.
3. Idempotent command + receipt where the write is consequential.
4. Acceptance test from `docs/16` (or a new `AT` ID) covering it.
5. No secrets, no invented data, no UI redesign outside the current stage.
6. Docs updated if a contract changed — and `docs/17` §3 if it was a decision.
