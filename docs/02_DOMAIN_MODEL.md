# 02 — Canonical domain model and invariants

Logical contract; not production SQL. Use UUIDs generated on the client, UTC instants, integer duration units at storage boundaries, explicit local dates for civil-day concepts and owner IDs for every persisted entity. All persisted entities carry `id`, `user_id`, `created_at`, `updated_at`, `revision` (server assigned, starting at 1); mutable entities may carry a tombstone. All entities below are owner-scoped. R1 can omit R2-only tables until migration.

## 1. Entity catalog

| Entity | Required domain fields | Optional / derived fields and notes |
|---|---|---|
| Commitment | name, category, active, weekly_target_minutes (>=0) | description, emoji/color metadata retained from v2, allocation_mode (fixed/flexible), sort_order; target zero means unset |
| Role | commitment_id, name, active | description, optional role target; never a separate root time total |
| Responsibility | commitment_id, title, state | role_id, description, cadence text; inventory record, not automatically a task (R2) |
| Season | name, start_date, end_date_exclusive, state | purpose; non-overlapping active season windows (R2) |
| TargetRule | commitment_id, effective_week_start, minutes | role_id, season_id provenance; versioned by effective week |
| Goal | commitment_id, title, status | role_id, deadline (civil date), description, success_criteria, progress_mode, metric_unit, metric_target (R2) |
| Milestone | goal_id, title, status | due_date, order, success_criteria (R2) |
| ProgressEntry | goal_id, value, recorded_at, operation | note; explicit metric update, append-only (R2) |
| Task | commitment_id, title, state, priority | role_id, goal_id, milestone_id, notes, due_date, due_at, estimate_minutes, completed_at, archived_at, template_occurrence_id (R2 template) |
| Delegation | task_id, assignee_label, state | requested_at, follow_up_date, response_note, closed_at (R2) |
| RecurrenceTemplate | commitment_id, title, recurrence_rule, active | role_id, due_offset, estimate, end_date, timezone, next materialization hint (R2) |
| WeekPlan | week_start_date (Monday), timezone, version, state | notes, approved_at, source plan id |
| Allocation | week_plan_id, commitment_id, target_minutes, planned_budget_minutes | role_id, kind (protected/fixed/flexible), historical snapshot of name |
| DayPlan | local_date, timezone, state, version | week_plan_id, focus outcome references, note |
| PlanBlock | day_plan_id, start_at, end_at, kind, state | commitment_id, role_id, task_id, source_template_id, original_block_id, plan snapshots |
| ObligationTemplate | title, commitment_id, weekday set, local start/end, timezone, active_from | role_id, active_until, exception dates, version (R2) |
| WorkSession | commitment_id, started_at, status, source | role_id, task_id, ended_at, notes, commitment/role/task title snapshots, plan_block_id; no stored duration |
| SessionCorrection | session_id, action, reason, base_effective_revision, created_at | replacement start/end/commitment/role/task, notes, prior values, supersedes correction id; append-only |
| TimeConflictResolution | involved session IDs, action, reason, prior resolution id | records explicit choice, produces corrections as needed |
| Review | period_type, period_start, period_end, timezone, state, version | frozen metrics snapshot, reflections, chosen actions, finalized_at |
| ReviewAction | review_id, text, state | optional task_id, commitment_id, follow_up_date |
| StudyTopic | commitment_id, subject_label, topic_label, status | parent_topic_id, revision_due_date, confidence (optional owner rating, not productivity score) (R2) |
| PracticeRecord | study_topic_id or subject label, date, type | attempted, correct, score, max_score, duration reference, notes (R2) |
| OwnerSettings | reporting_timezone_mode | timezone id if fixed; reminder preferences, onboarding flag |
| CommandReceipt | command_id, command_type, request_hash, result, committed_at | owner-scoped server receipt for safe retry of transactional commands |

Task states normalize the legacy flags: `open`, `in_progress`, `waiting`, `completed`, `archived`. Completed tasks are implicitly archived from active queries; an incomplete manually archived task is `archived`. Preserve completion date on archived history. A task deletion uses a tombstone, not permanent removal from historical references. Distinguish archived vs completed using state. A reopened task clears completed_at, preserving completion event history if available. Plan `kind` is `commitment`, `buffer`, `unallocated`; personal activities are commitments, not buffer. Plan states `draft`, `approved`, `superseded`; block states `planned`, `skipped`, `cancelled`, `rescheduled` (execution status is derived independently).

## 2. Relationships and scope

- Commitment 1:N roles, tasks, goals, target rules and sessions; role belongs to exactly one commitment, never nested in another role. A session may be directly under the root with no role.
- Goal belongs to one commitment and optionally one role. Milestone belongs to one goal. Task may reference a goal/milestone or neither; a milestone requires its goal. Referenced role/goal/milestone must share the task's commitment and any non-null goal role must be compatible.
- A WorkSession references one mandatory commitment and optional role/task. At assignment time a task must have the same commitment and compatible role. Moving a task later never moves historical session time; history retains attribution snapshots.
- WorkSession raw state: `active` iff ended_at null; `completed` iff ended_at non-null and >= started_at. Source `timer`, `manual`, `migration`. Corrections do not introduce a cancelled raw state.
- Session correction `replace` supplies a full effective classification and interval; `exclude` removes it from effective accounting without deleting raw record; `restore` explicitly restores a prior valid effective state. Latest accepted correction revision determines effective record. Only completed raw records may be corrected.
- Each plan block has a positive interval; it belongs to a civil day; cross-midnight intention is split into separate linked plan blocks, unlike raw sessions.
- One approved version of a plan per owner/period; preserve superseded snapshots. Plans do not start or stop sessions by themselves.
- Exactly one active raw session at most per owner across all connected browsers; enforce in PostgreSQL (13).

## 3. Historical snapshots

Raw session fields started_at, ended_at (after stop), commitment_id, role_id remain immutable once completed. Task and notes may be edited as metadata; record task snapshot when assigned; explicit historical task reassignment updates the snapshot with an audit event if used. A change to a commitment or role name changes future selection but does not erase original identity; analytics aggregate by stable ID, with latest label and optional historical label. Session correction produces effective projection, never overwrites original observation. Review snapshots remain unchanged when later records are corrected; generate a new version if desired.

## 4. Time semantics

Use half-open intervals `[start, end)` and precise UTC instants for interval arithmetic. Calculate seconds/milliseconds from endpoints, round only when formatting aggregate minutes. Civil dates use chosen reporting timezone (default device current timezone, inherited v2; optional pinned timezone proposal). Weeks always begin Monday at civil midnight in the reporting timezone and end at the next Monday; no configurable week-start setting. Plans store their original timezone to preserve intention; changing reporting timezone does not silently move scheduled instants. DST days can have 23 or 25 elapsed hours. The ordinary 168h week is only a typical case.

## 5. Domain service boundaries

Commands (write): CommitmentService, TaskService, GoalService, PlanningService, TimerService, CorrectionService, ReviewService, StudyService, SettingsService. Every command validates input, ownership, cross-reference and state, then atomically commits server data; transactional commands include an idempotency receipt. Queries (read): TimeProjection, CapacityService, HistoryService, AnalyticsService, ReviewSnapshotService. The web API client reads server results and invalidates affected in-memory queries. Background coordinator calls services, never bypasses rules.

## 6. Validation and indexes

Nonblank trimmed names/titles; nonnegative integer minute budgets; positive plan intervals; no future manual actuals; no cross-owner links; invalid or deleted parents forbidden on creation. Index sessions by owner/status/start/end/commitment, tasks by commitment/state/due_date, roles by commitment/active, corrections by session/revision, plans by owner/date/version, targets by commitment/effective week, command receipts by owner/command ID. Validate client input for convenience and enforce all invariants server-side. Never hard-delete completed sessions, roles, commitments or finalized review versions through standard commands.
