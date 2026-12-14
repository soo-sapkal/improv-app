# Graph Report - .  (2026-12-14)

## Corpus Check
- Corpus is ~18,207 words - fits in a single context window. You may not need a graph.

## Summary
- 166 nodes · 295 edges · 10 communities detected
- Extraction: 89% EXTRACTED · 11% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.79)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Goals, Delegation and R2 Features|Goals, Delegation and R2 Features]]
- [[_COMMUNITY_Timer and Session Tracking|Timer and Session Tracking]]
- [[_COMMUNITY_Commitments, Targets and Tasks|Commitments, Targets and Tasks]]
- [[_COMMUNITY_Corrections and Interval Accounting|Corrections and Interval Accounting]]
- [[_COMMUNITY_Release Scope and Time Semantics|Release Scope and Time Semantics]]
- [[_COMMUNITY_Reviews and Command Receipts|Reviews and Command Receipts]]
- [[_COMMUNITY_Weekly and Daily Planning|Weekly and Daily Planning]]
- [[_COMMUNITY_Security and Auth Boundary|Security and Auth Boundary]]
- [[_COMMUNITY_Boilerplate Icon Sprite|Boilerplate Icon Sprite]]
- [[_COMMUNITY_App Favicon Artwork|App Favicon Artwork]]

## God Nodes (most connected - your core abstractions)
1. `WorkSession` - 21 edges
2. `Commitment` - 19 edges
3. `R1 Initial Useful Web/PWA Release` - 17 edges
4. `R2 Expanded Personal Planning/Review Release` - 15 edges
5. `S-01 Session State Machine` - 13 edges
6. `Task` - 12 edges
7. `G-01 GATE 2027 Preparation` - 11 edges
8. `H-02 Interval Accounting Algorithm` - 10 edges
9. `P-01 Weekly Capacity` - 9 edges
10. `S-04 Correction Model` - 9 edges

## Surprising Connections (you probably didn't know these)
- `Vite PWA Entry Point index.html` --implements--> `X-01 Architecture Owner-Approved Scope`  [INFERRED]
  index.html → docs/13_ARCHITECTURE_ONLINE_PWA.md
- `X-01 Architecture Owner-Approved Scope` --references--> `React TypeScript Vite Scaffold Template`  [EXTRACTED]
  docs/13_ARCHITECTURE_ONLINE_PWA.md → README.md
- `A-02 Metrics Definitions` --semantically_similar_to--> `H-02 Interval Accounting Algorithm`  [INFERRED] [semantically similar]
  docs/09_ANALYTICS_AND_DECISION_SUPPORT.md → docs/08_LIFE_ACCOUNTING_AND_HISTORY.md
- `B-04 PWA Lifecycle` --conceptually_related_to--> `X-01 Architecture Owner-Approved Scope`  [INFERRED]
  docs/12_BACKGROUND_PROCESSES.md → docs/13_ARCHITECTURE_ONLINE_PWA.md
- `P-03 Seasonal Priorities` --conceptually_related_to--> `R2 Expanded Personal Planning/Review Release`  [EXTRACTED]
  docs/05_PRIORITY_AND_CAPACITY.md → docs/00_README.md

## Hyperedges (group relationships)
- **Commitment Role Goal Milestone Task WorkSession Attribution Chain** — 02_domain_model_commitment, 02_domain_model_role, 02_domain_model_goal, 02_domain_model_milestone, 02_domain_model_task, 02_domain_model_worksession [EXTRACTED 1.00]
- **Effective Time Accounting Raw Sessions Corrections and Interval Sweep** — 02_domain_model_worksession, 02_domain_model_sessioncorrection, 08_life_accounting_and_history_h_02, 07_time_tracking_s_04 [EXTRACTED 1.00]
- **Idempotent Command Receipt Transaction Pattern** — 02_domain_model_commandreceipt, 13_architecture_online_pwa_x_02, 07_time_tracking_s_01, 13_architecture_online_pwa_x_05 [EXTRACTED 1.00]

## Communities

### Community 0 - "Goals, Delegation and R2 Features"
Cohesion: 0.1
Nodes (35): R2 Expanded Personal Planning/Review Release, Owner Life Context College Internship TARSR GATE 2027, Commitment, Delegation, Goal, Milestone, RecurrenceTemplate, Responsibility (+27 more)

### Community 1 - "Timer and Session Tracking"
Cohesion: 0.12
Nodes (22): Quick Model Commitment to WorkSession Chain, Domain Service Boundaries Command and Query Services, WorkSession, T-05 Task Queries and Completion Metrics, P-09 Starting Work From a Plan, S-01 Session State Machine, S-03 Manual and Backdated Entry, S-06 Read Model and Edge Cases (+14 more)

### Community 2 - "Commitments, Targets and Tasks"
Cohesion: 0.13
Nodes (19): Personal Life OS Functional and System Specification v3.1, Functional Module Catalog C T P S H A R G B X, Season, TargetRule, C-01 Commitment Lifecycle, C-05 Targets, T-01 Native Task Lifecycle, P-01 Weekly Capacity (+11 more)

### Community 3 - "Corrections and Interval Accounting"
Cohesion: 0.14
Nodes (19): Normative Language and Document Precedence, Success Criteria, Entity Catalog and Common Field Contract, Historical Snapshot Immutability, SessionCorrection, S-04 Correction Model, S-05 Overlap and Duplicate Handling, H-02 Interval Accounting Algorithm (+11 more)

### Community 4 - "Release Scope and Time Semantics"
Cohesion: 0.14
Nodes (19): Implementation Guardrails, Owner-Approved Revision 3.1 Online-Only Monday Week, R1 Initial Useful Web/PWA Release, R3 Optional Web Enhancements Release, Explicit Non-Goals, Time Semantics Half-Open Intervals UTC Monday Weeks, H-05 Reporting Timezone, A-01 Range Queries (+11 more)

### Community 5 - "Reviews and Command Receipts"
Cohesion: 0.14
Nodes (16): CommandReceipt, Review, ReviewAction, S-02 Active Timer and Recovery, A-05 Deterministic Observations, R-03 End-of-Day Review, R-04 Weekly Review, B-01 Lifecycle Coordinator (+8 more)

### Community 6 - "Weekly and Daily Planning"
Cohesion: 0.18
Nodes (13): DayPlan, ObligationTemplate, PlanBlock, WeekPlan, P-05 What-If and Recalculation, P-06 Weekly Plan Workflow, P-07 Daily Plan and Time Blocks, P-08 Recurring Obligations and Exceptions (+5 more)

### Community 7 - "Security and Auth Boundary"
Cohesion: 0.32
Nodes (8): Actors and System Boundary Owner App Supabase, Product Principles, G-06 Personal Life and Time Maintenance, X-07 Request Failure Handling, X-08 Authentication, X-09 Authorization and Backend Validation RLS, W-09 Network Auth Request Recovery, D16 Logout Decision

### Community 8 - "Boilerplate Icon Sprite"
Cohesion: 0.43
Nodes (7): Bluesky Social Icon, Discord Social Icon, Documentation Icon, GitHub Social Icon, Social / Community Icon, SVG Icon Sprite Sheet, X (Twitter) Social Icon

### Community 9 - "App Favicon Artwork"
Cohesion: 1.0
Nodes (3): Energy / Speed / Productivity Symbolism, Blurred Purple-to-Blue Glow Gradient Inside Bolt, Purple Lightning Bolt App Logo

## Knowledge Gaps
- **29 isolated node(s):** `Vite PWA Entry Point index.html`, `React TypeScript Vite Scaffold Template`, `Explicit Non-Goals`, `P-05 What-If and Recalculation`, `P-11 Plan Status and Rollover` (+24 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `R1 Initial Useful Web/PWA Release` connect `Release Scope and Time Semantics` to `Goals, Delegation and R2 Features`, `Timer and Session Tracking`, `Commitments, Targets and Tasks`, `Corrections and Interval Accounting`, `Reviews and Command Receipts`, `Weekly and Daily Planning`, `Security and Auth Boundary`?**
  _High betweenness centrality (0.211) - this node is a cross-community bridge._
- **Why does `WorkSession` connect `Timer and Session Tracking` to `Goals, Delegation and R2 Features`, `Corrections and Interval Accounting`, `Release Scope and Time Semantics`, `Reviews and Command Receipts`, `Weekly and Daily Planning`?**
  _High betweenness centrality (0.196) - this node is a cross-community bridge._
- **Why does `Commitment` connect `Goals, Delegation and R2 Features` to `Timer and Session Tracking`, `Commitments, Targets and Tasks`, `Weekly and Daily Planning`, `Security and Auth Boundary`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `S-01 Session State Machine` (e.g. with `Domain Service Boundaries Command and Query Services` and `P-09 Starting Work From a Plan`) actually correct?**
  _`S-01 Session State Machine` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Vite PWA Entry Point index.html`, `React TypeScript Vite Scaffold Template`, `Explicit Non-Goals` to the rest of the system?**
  _29 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Goals, Delegation and R2 Features` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `Timer and Session Tracking` be split into smaller, more focused modules?**
  _Cohesion score 0.12 - nodes in this community are weakly interconnected._