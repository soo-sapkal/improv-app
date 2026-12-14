# Personal Life OS — Functional & System Specification

Version: 3.1 draft — owner-approved platform changes | 10 December 2026 | Single-owner personal application

This specification describes **what the application does**, not how it looks. It is a proposed successor to Personal Time OS v2 and is intended as a handoff to developers or coding agents. It contains no UI designs, screen layouts or styling requirements. No application has been implemented by this documentation task.

## Reading order

| File | Scope |
|---|---|
| [01_PRODUCT_SCOPE.md](01_PRODUCT_SCOPE.md) | Purpose, life context, requirements, scope and release priorities |
| [02_DOMAIN_MODEL.md](02_DOMAIN_MODEL.md) | Entities, relationships, fields, invariants and data ownership |
| [03_COMMITMENTS_AND_ROLES.md](03_COMMITMENTS_AND_ROLES.md) | Life inventory, commitments, roles, lifecycle and targets |
| [04_GOALS_MILESTONES_AND_TASKS.md](04_GOALS_MILESTONES_AND_TASKS.md) | Goals, milestones, task management, delegation and recurrence |
| [05_PRIORITY_AND_CAPACITY.md](05_PRIORITY_AND_CAPACITY.md) | Seasonal priorities, time budgets and prioritization |
| [06_PLANNING_AND_SCHEDULING.md](06_PLANNING_AND_SCHEDULING.md) | Weekly and daily plans, recurring obligations, plan reconciliation |
| [07_TIME_TRACKING.md](07_TIME_TRACKING.md) | Timer, switching, recovery, manual entry and audit corrections |
| [08_LIFE_ACCOUNTING_AND_HISTORY.md](08_LIFE_ACCOUNTING_AND_HISTORY.md) | 24-hour timeline, unknown time, interval rules and history |
| [09_ANALYTICS_AND_DECISION_SUPPORT.md](09_ANALYTICS_AND_DECISION_SUPPORT.md) | Metrics, comparisons, insights, reports and trends |
| [10_DAILY_WEEKLY_REVIEW.md](10_DAILY_WEEKLY_REVIEW.md) | Personal operating routines and review workflows |
| [11_GATE_AND_PERSONAL_WORKFLOWS.md](11_GATE_AND_PERSONAL_WORKFLOWS.md) | GATE, college, internship, TARSR, skills and personal workflows |
| [12_BACKGROUND_PROCESSES.md](12_BACKGROUND_PROCESSES.md) | Triggers, job lifecycle, notifications and failure recovery |
| [13_ARCHITECTURE_ONLINE_PWA.md](13_ARCHITECTURE_ONLINE_PWA.md) | Online PWA, canonical database, transactions and request recovery |
| [14_SECURITY_SETTINGS_AND_DATA.md](14_SECURITY_SETTINGS_AND_DATA.md) | Auth, settings, privacy, backups and migrations |
| [15_END_TO_END_WORKFLOWS.md](15_END_TO_END_WORKFLOWS.md) | Integrated scenarios from planning to reporting |
| [16_ACCEPTANCE_AND_TESTING.md](16_ACCEPTANCE_AND_TESTING.md) | Requirements traceability, tests and release gates |
| [17_BUILD_ORDER_AND_DECISIONS.md](17_BUILD_ORDER_AND_DECISIONS.md) | Implementation sequence, source mapping and open decisions |

## Normative language and precedence

- MUST / MUST NOT: mandatory behavior for the specified release, subject to owner approval of this draft.
- SHOULD: recommended default; document any deviation. MAY: optional.
- R1 = initial useful web/PWA release; R2 = expanded personal planning/review release; R3 = optional web enhancements only. Release boundaries are delivery priorities, not permission to omit a requirement forever.
- `[Retained]` means supported by the September v2 documents; `[Expanded]` means a Life OS proposal building on that baseline; `[Changed]` means an explicit departure. See 17 for decisions and provenance. New detail is proposed, not asserted as an original source requirement.
- In this draft, 02 governs data contracts, 07–08 govern time semantics, 13 governs server persistence and request handling, and 17 records overrides. If conflicting legacy instructions exist, do not implement them alongside this draft.

## Source basis

The supplied `Docs.zip` contains 22 Markdown documents. Its September 22, 2026 v2 architecture explicitly replaces earlier planning. The baseline is the nine v2 documents (`00_ARCHITECTURE_OVERVIEW.md` through `08_OPEN_DECISIONS.md`, with their exact filenames listed in 17). Older August docs provide context only; obsolete Microsoft To Do integration, cancel state, and older timer rules are not reinstated. The other basis is the owner's December 10 description and the subsequent Life OS proposal in this conversation. No web research, syllabus lookup, external schedule, or unprovided personal information was used.

## Quick model

Commitment → optional Role → Goal → optional Milestone → Task → WorkSession. Goals and milestones are optional for tasks; task selection is optional for sessions. A commitment is mandatory for every task and session. Plans are intentions; sessions are observed or manually reported activity. Time is not task completion. All analytics distinguish known, unknown and conflicting time. A weekly budget is a constraint, not a score.

## Implementation guardrails

Implement domain rules for one responsive web/PWA client and its backend. Do not silently add collaboration, AI-generated tasks, calendar integration, surveillance, or gamification. Do not seed fictional time logs or claim the owner has completed activities not recorded. The sample schedules are adjustable examples, not commitments. Before release, confirm high-impact decisions in 17, particularly audit corrections and time-zone semantics.

## Owner-approved revision 3.1

- Online-only web/PWA, one canonical Supabase PostgreSQL database. Network required to read current records or commit changes.
- No local-first storage, durable client write queue, replication, synchronization engine, merge/conflict reconciliation or native app. Normal transactional concurrency protection and request error handling remain.
- Fixed Monday–Sunday reporting, planning, capacity, targets and reviews. No Sunday-start setting.
- These choices override any incompatible older source. Other functionality remains in scope; timezone and audit correction decisions are not newly approved.
