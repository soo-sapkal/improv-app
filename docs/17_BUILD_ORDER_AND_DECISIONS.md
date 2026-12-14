# 17 — Build order, source mapping and decisions requiring approval

## 1. Implementation sequence

Build vertical slices with domain tests before additional modules. Do not design screens in this phase. A developer may choose internal code organization, but must obey behavior and data contracts.

| Stage | Work package | Completion gate |
|---|---|---|
| 0 | Confirm high-impact decisions, schema contracts, fixed account, test fixtures | Owner approves correction/timezone policy; no external accounts assumed |
| 1 | Supabase schema/RLS, web foundation, domain services, commitments/roles/tasks | Online CRUD and server validation tests pass |
| 2 | Timer, manual entry, correction overlay, interval projection and history | Recovery, overlap, midnight, audit tests pass; usable online time audit |
| 3 | Basic capacity, target rules, daily/weekly plan, analytics and review | Target snapshots, plan versions, coverage and review tests pass |
| 4 | Server command hardening, fresh-browser recovery, PWA installability and privacy guardrails | Integration tests and R1 release gate; verify security and recovery before release |
| 5 | Goals/milestones, inventory, delegation, recurrence, season and domain-specific GATE tracking | R2 data migration and feature tests |
| 6 | Trends, richer reviews, optional reminders/export | R2 regression, best-effort scheduling documented |
| 7 | Optional web-only enhancements (e.g. realtime query refresh) | Core tests remain green |

During current GATE preparation season, prioritize using the minimal working tool rather than making application development a new major obligation. Stage 2 online prototype can provide immediate awareness; full R1 requires security and recovery gates. No calendar deadlines or engineering duration promises assumed.

## 2. Source precedence and traceability

Source archive `Docs.zip`: nine September 22 v2 documents have precedence; August docs are superseded when incompatible. This draft also uses the current conversation's Life OS proposal and owner's description. No external web facts used. New feature behavior, architecture hardening and defaults below are proposed design decisions, not claims of original documentation. Source files are not included in the generated ZIP; original archive remains unchanged.

| Original v2 document | Retained / extended in new files |
|---|---|
| 00_ARCHITECTURE_OVERVIEW.md | 01,02,07,13 — online-only web, one owner, task/session hierarchy, timestamp rules |
| 01_DATABASE_SCHEMA.md | 02,07,13,14 — UUIDs, owner IDs, raw immutability, RLS; logical schema extended |
| 02_DOMAIN_RULES_AND_INVARIANTS.md | 03,04,07,08,09 — lifecycle, timer switch, task snapshot, ranges |
| 03_ANDROID_IMPLEMENTATION_GUIDE.md | Excluded by owner-approved web-only scope |
| 04_WEB_IMPLEMENTATION_GUIDE.md | 12,13 — React/Vite online PWA and lifecycle |
| 05_SYNC_ENGINE.md | Excluded; replaced by direct server commands and ordinary request recovery in 13 |
| 06_AUTH_AND_SECURITY.md | 14 — fixed owner, provisioning, auth persistence, credentials and RLS |
| 07_FEATURE_CHECKLIST.md | 01,16,17 — release requirements and traceability |
| 08_OPEN_DECISIONS.md | this file — defaults retained or revised explicitly |

Legacy v2 feature IDs (historical mapping only; offline and native requirements excluded): F01/F02/F04–F08b → 07; F09–F13 → 03; F14–F19 → 04; F20–F23 → 08; F24–F30 → 08–09; F31–F36 → 12–13; F37 → 12 (deferred); F38–F46/F-NEW1/F-NEW2 → 13–14; F55–F57/F59/F-NEW3 → 14; F03/F08c/F-MS/F58 and older Microsoft F47–F54 excluded (raw cancellation/deletion and Microsoft integration). F60 theme is outside requested scope. Archived task/commitment retrieval promoted to support history; custom ranges retained in R1. Older testing document informs testing approach but obsolete cancel/MS assertions excluded.

## 3. Explicit decisions and departures

| ID | Decision | Proposed default / rationale | Status |
|---|---|---|---|
| D01 | Product naming | Personal Life OS, evolves Personal Time OS | Proposal |
| D02 | Platform scope | Responsive web/PWA only; no native apps | Owner approved |
| D03 | Core time correction | Keep raw immutable, append correction/exclusion/restore; unlike v2 effective history may change | Owner approval needed |
| D04 | Manual actual entry | R1, explicit timestamps, reason, no inferred schedule | Proposal |
| D05 | Full-day accounting | R1, include sleep/rest/travel as commitments, unknown/conflict explicit | Proposal |
| D06 | Active timer | One global active session enforced by server; reject stale commands | Derived from owner-approved online scope |
| D07 | Persistence | Online-only Supabase canonical DB; no offline writes, local database or sync engine | Owner approved |
| D08 | Task deletion | Tombstone logical deletion, snapshot retained; not hard deletion on server as v2 | Proposal |
| D09 | Mid-session task | Final task only in R1 (v2 default); use switch for exact task time; segments deferred | Retained default |
| D10 | Reactivation | No auto-unarchive; roles/templates explicit restoration | Retained + expansion |
| D11 | Timezone/week | Week begins Monday, not configurable; timezone preference remains open | Monday owner approved; timezone open |
| D12 | Target history | Effective-week versioning and approved snapshots; no retrospective rewrite | Proposal |
| D13 | Notifications | Opt-in R2, best effort; no mandatory push | Retained deferred + proposal |
| D14 | Export/account deletion | Export R2 optional; account deletion deferred; browser clear/sign-out R1 | Retained deferred + proposal |
| D15 | Recurring tasks | Explicitly authorized templates only; no autonomous suggestion-generated tasks | Proposal clarifying source exclusion |
| D16 | Logout | Clear private in-memory state; server records persist; reauth on expiry | Derived from online scope |
| D17 | Priority | No invented target; GATE protected by owner's choice; 3 suggested daily outcomes; no score | Proposal |
| D18 | Background thresholds | 4h long session advisory, 80% low coverage, 7-day recurrence horizon, retry delays configurable | Proposed defaults, not measured |
| D19 | Planning/reviews | Versioned intentions and frozen review metrics; explicit revisions | Proposal |
| D20 | GATE data | Owner-defined topics/exam date; no syllabus or rank inference | Source-limited design |

If D03 is rejected, revert to v2 completed-session immutability and no effective correction; retain manual backfill but communicate inaccurate accidental sessions as uncorrectable, update 02/07/08/09/13/16. D02, D07 and Monday in D11 are confirmed by the owner and override prior specifications; do not reintroduce offline synchronization or native clients. Timezone and correction policy remain unconfirmed.

## 4. Unknown personal inputs (not blockers for generic app)

Exact GATE exam date and syllabus, preferred preparation hours, applicable college/internship weekdays and transition dates, after-college internship hours, TARSR end time/weekly commitment, travel/sleep preferences and weekend availability. Seed suggestions only; all are editable/owner-confirmed. No actual recorded activity supplied. Existing application code or production schema not supplied, so migration requirements conditional. No target devices/browser compatibility testing or deployment infrastructure verified.

## 5. Developer handoff checklist

Read 00–02 then domain files in build order. Record chosen decisions and update affected contracts before writing migrations. Implement tests for all R1 invariants. Keep feature code independent of view layouts. Do not treat sample times as production seed actuals. Do not use legacy MS Graph, cancel state, mutable raw history, or productivity score. Keep secrets out of repo. For each completed stage document tests actually run, known defects, migration risks and unresolved decisions. The specification is functional/logical; concrete SQL migrations, API implementation, UI, production deployment and source code remain future engineering work.
