# 01 — Product scope & philosophy

## 1. Problem and owner context

The owner has completed semester 5 of third-year IT engineering. College is ordinarily 09:00–17:00. A college-based web-development internship occupies 09:00–17:00 during the current December holiday period and may occur after college when teaching resumes. The owner then works with Team Anantam Rocketry and Space Research (TARSR), with three concurrent roles: Executive Director, Editorial Lead and Ground Station Engineer. Earlier roles included social media design and automation engineering; these are background, not automatically current role assignments. GATE is expected in February 2027, and preparation is currently described as essentially not started. Technical skill development and ordinary personal life also require time. Exact exam date, study syllabus, travel times, working days, internship dates, team end time and weekend availability are unknown.

The app is intended to reveal where time goes and help decide how to allocate limited capacity. It must not become an additional full-time project. The first release should work before elaborate features are finished.

## 2. Product questions

- What are my current commitments, roles, responsibilities and goals?
- Which commitments are fixed, flexible, temporarily urgent or delegable?
- What am I planning to do today, and what can fit in the week?
- What am I actually doing right now, and what did I do earlier?
- What outcomes did I complete independently of time spent?
- Which commitments received more or less time than planned?
- How much time remains unknown? What needs correction rather than judgment?
- What changes should I deliberately make in the next day or week?

## 3. Functional modules and release scope

| ID | Module | R1 core | R2 expansion | R3 / optional |
|---|---|---|---|---|
| C | Commitments and roles | Lifecycle, weekly targets, role breakdown | Inventory and season-specific targets | — |
| T | Tasks | Built-in CRUD, completion, archive, deadlines | Goals, milestones, recurring templates, delegation | — |
| P | Priority and planning | Weekly capacity, simple time blocks, daily outcomes | Seasonal priorities, recurring schedules, flexible planning | — |
| S | Sessions | Start/stop/switch, persistent timer, manual entries, audit correction | Optional task-level segments | — |
| H | History | Daily/weekly/custom time and unknown coverage | Reconciliation assistance | — |
| A | Analytics | Totals, targets, planned vs actual, role breakdown | Trends, goal progress and observations | — |
| R | Review | Daily and weekly review records | Compare reviews and action follow-up | — |
| G | GATE and personal workflows | Commitment and tasks, configurable target | Study topic coverage, practice and mock records | — |
| B | Background | Recovery, triggers and derived invalidation | Opt-in reminders | Optional web push |
| X | Infrastructure | Online PWA, single-owner auth, Supabase database | Optional export improvements | Optional realtime |

R1 intentionally includes untracked time, manual entry and correction instead of postponing them as the source v2 did. R2 must not be required for accurate R1 time accounting. The only supported application is a responsive web/PWA. All required product modules remain in scope.

## 4. Principles

1. Facts before advice. The app reports recorded facts, not assumed activity.
2. Online-only. A mutation is complete only after the server commits it; no local-first persistence or deferred writes.
3. Distinct measures. Hours spent, tasks completed and goals achieved are different.
4. Low friction. Commitment-only tracking is valid. Detailed classification is optional during capture and can be completed during review.
5. Historical trust. Preserve original time records and audit any corrections.
6. Sustainable capacity. Sleep, rest and personal time are valid activities, not productivity penalties.
7. User control. Suggestions never automatically change commitments, create tasks, reallocate the day or mark work complete.
8. Neutrality. No XP, streaks, badges, rankings or composite productivity scores. No judgment of unknown time.

## 5. Actors and system boundary

Owner: manages all commitments, records actual work, plans tasks, confirms corrections and performs reviews. Application: stores and derives data, validates commands, validates server transactions and produces factual observations. Supabase: the sole authoritative application database, authentication and enforcement of data invariants. Browser memory is temporary. Delegated team members are text/contact references only; they do not have accounts or receive automatic messages. No integration into college or team systems is assumed.

## 6. Success criteria

- Owner can record a switch from internship to TARSR while connected, then recover the running session after closing the app.
- A selected day's known time plus unknown time equals its elapsed capacity; overlapping records are explicitly accounted for without inflated totals.
- Weekly reports distinguish target, planned, actual, unknown and over-capacity.
- The owner can separate management, editorial and ground station effort under TARSR without counting the same interval multiple times.
- GATE preparation is independently reportable and can be protected in the plan until the owner sets or changes its target date.
- Signing in from a replacement device retrieves all committed records. Failed or uncertain requests are clearly identified.
- All data corrections, missing time, request failures and changes to historical plans are traceable.

## 7. Explicit non-goals

No UI specification; no external calendar integration or Microsoft To Do; no team collaboration portal, payroll, social feed, invasive device monitoring, automatically inferred work, AI assistant, automatic task creation/deletion by the decision engine, financial management or exam-content recommendation engine. No fixed GATE syllabus or assumed study hours. No requirement for continuous background execution. No native applications, offline CRUD, local application database, background synchronization or merge engine. The app is for the owner alone, not a commercial multi-user service.
