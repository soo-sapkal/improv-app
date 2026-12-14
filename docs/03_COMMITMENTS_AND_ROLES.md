# 03 — Commitments, roles and life inventory

## C-01 Commitment lifecycle [Retained + Expanded] — R1

A commitment is a stable bucket of actual or planned time. It is not a task or a project sprint. It may be academic, professional, growth, personal, maintenance or transition. Category is grouping metadata; each session has only one actual commitment. Create with name, category, optional description, fixed/flexible classification and weekly target. Validate name and target; allow zero as no target. Editing a name/category does not change previous durations. Names SHOULD be unique among active commitments to avoid ambiguity; IDs are authoritative.

Deactivate: if a session for that commitment is running, require owner to stop it first (no hidden time truncation). In one transaction, mark commitment inactive, archive its noncompleted active tasks and deactivate roles, preserving prior role activity for manual restoration. Preserve completed tasks, sessions, goals and approved plans. Pause generation of its recurring task/obligation templates. Future unexecuted blocks are flagged for plan review, not silently removed. Reactivation restores the root only; tasks and roles are individually reactivated/unarchived; generation resumes only when templates are explicitly enabled. No hard-delete. Inactive commitments remain in historical queries and may receive a manual historical record or correction if they were appropriate at the time (explicit confirmation). They cannot start new live sessions.

## C-02 Roles/sub-commitments [Expanded] — R1

Roles partition responsibilities without duplicating root time. TARSR is the main example. Create roles only under an active commitment. Role selection is optional, including when multiple roles exist. Rename without changing historical attribution. Deactivation blocks future live selection; existing sessions must be stopped/switched first, affected open tasks are archived (explicit action, atomic), historical reports preserved. Reactivation is manual. If a role has no target it still reports actual time. Direct root work appears in an explicit `No role` subtotal, never distributed automatically among roles.

## C-03 Inventory [Expanded] — R2

Maintain descriptions of recurring responsibilities and intended outcomes for each commitment/role. Each responsibility may be active, paused or retired. Examples: team supervision, editorial coordination, ground station development. A responsibility may link to goals or tasks through owner action; it does not create work automatically. Inventory review asks whether a responsibility is still owned, needs delegation, or no longer requires time. Preserve retired responsibility notes.

## C-04 Initial suggested commitments (owner-confirmed, not automatic records of activity)

| Commitment | Roles / scope | Initial target |
|---|---|---|
| College | Lectures, practicals, assignments, academic projects | Unset until actual weekly schedule confirmed |
| Internship | Web-development work, deliverables and internship learning | Unset; 09:00–17:00 current holiday obligation is known |
| TARSR | Executive Director; Editorial Lead; Ground Station Engineer | Unset |
| GATE 2027 | Study, practice, revision and mock preparation | Unset; protect target after owner chooses |
| Skills & Career | Placement prep, programming, personal development | Unset |
| Personal & Rest | Meals, recreation, family, hygiene | Unset |
| Sleep | Sleep only | Unset |
| Travel & Transitions | Commute, waiting, transitions | Unset |

Use a one-time owner-confirmed seed action with stable seed IDs/idempotency. Owner may rename/split categories, choose not to use a suggestion or add a new commitment. Do not invent tasks, targets or recorded time on setup. Internship and College remain distinct even if they share the same premises. Learning undertaken as part of internship is Internship unless explicitly classified differently. TARSR role history is distinct from Skills even if technical learning occurs.

## C-05 Targets [Retained + Expanded] — R1

Store target rule per effective week; zero means not set. A current target edit prompts selection of effective week (default next week, with explicit current-week override). Preserve target snapshot on approved week plan. A root target includes role targets; sum of role targets must not exceed root target when set (warn and require resolution before approving the plan). Role targets without root target are allowed and shown separately. Root planned budget and root actual total never double count role subsets. Target is desired investment, not a guaranteed reservation or a score. See 05 and 09.

## Acceptance conditions

- Create TARSR and three roles; two hours management plus one hour editorial plus one hour direct = four root hours, with no double counting.
- Deactivate commitment with open tasks; archived tasks and historical time remain queryable; no new timer starts against it.
- Reactivation does not silently restore tasks or role templates.
- A target changed for next week does not rewrite last week's target comparison.
