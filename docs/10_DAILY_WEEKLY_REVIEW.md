# 10 — Daily and weekly review process

## R-01 Morning planning ritual — R1

Owner opens/requests today's plan, checks fixed obligations and deadlines, selects up to three focus outcomes and reserves feasible time for protected priorities. Suggested duration five minutes, not an enforced limit. If no plan exists, create draft explicitly; tracking works independently. Check current active timer from prior day; if unexpected, stop and correct through 07 rather than silently resetting. Bring forward unfinished tasks by reference only if chosen. Confirm today or leave draft; show capacity and unknown estimates. No automated task reassignment.

## R-02 During-day execution — R1

Start/switch timer when activity changes; optional task. Capture new task under commitment without interrupting timer. For team obligations choose do/delegate/review/defer as appropriate. Mark tasks complete independently of session stop. Actual activity may diverge from plan. At transitions, record personal time if desired; unknown time can be reconciled later. Review active and scheduled context; no mandatory check-in or punitive notifications.

## R-03 End-of-day review — R1

Suggested ten-minute process: select local date; load timeline, plan/actual comparisons, unknown gaps, conflicts, task completions and deadlines. Resolve or acknowledge anomalies (stop forgotten session, manual entry, correction, conflict resolution). Owner can leave unknown and unresolved intervals; include their duration in review. Record what mattered, what was achieved, what displaced planned work, what remains, and one or more next actions. Reflection fields optional; no forced journaling. Choose whether to carry tasks to tomorrow, update task estimates or create new tasks; each is an explicit command. Finalize review only after owner confirms snapshot and any unresolved/provisional data flags.

Review state draft/finalized/superseded. Draft autosave to the server when connected; explicitly identify unsuccessful saves; finalize creates frozen metrics (range, timezone, plan version, target revision, data revision, actual/unknown/conflict seconds, task counts, generated_at). If current day active, snapshot explicitly provisional through as_of; later finalization version can use full-day metrics. Existing finalized review cannot be silently overwritten; reopen as new version preserving previous. Corrections after finalization mark live comparison stale; owner may revise. No finalization implies completed tasks or day.

## R-04 Weekly review — R1/R2

Suggested 30 minutes. Select completed week by default (current partial week allowed and labeled). Review budget, fixed/protected allocation, actual by commitment and roles, target variance, unknown/conflicts, task and goal outcomes, delegated/waiting tasks (R2), and unfinished work. Compare first approved plan and latest version. Ask: Where did time actually go? What outcomes mattered? What overran? What deserves more time? What can be delegated/deferred? Was the plan feasible? Review sleep/rest as ordinary life categories without productivity judgment. GATE priority is contextual until exam; owner decides target changes.

Create review actions with text, commitment, optional due/follow-up date and optional linked task. Actions are explicit; a review does not automatically modify targets, create tasks, or approve next week. Confirm each action to create task/change allocation if desired, using separate idempotent command IDs. Draft next week from review with target versions and capacity; preserve reviewed week. Finalize snapshot with notes and chosen changes. Track action states open/done/dropped; completing linked task may suggest marking action done, not automatic unless explicitly configured later.

## R-05 Review history and baseline audit — R2

Owner may start a seven-day baseline audit without imposed timetable. Record actual time, then compare coverage and allocation, identify recurring responsibilities and choose targets. Store review dates and versions; compare successive weeks only with coverage/timezone caveats. Missing review is not failure and no streak counter. Allow review of any historical day/week with data; never generate fictional past reflections. If review due reminder enabled, job produces prompt once per period (12), not automatic finalization.

## Acceptance

Finalize day with 2h unknown → snapshot retains 2h; add one-hour manual record later → live unknown 1h, original snapshot unchanged and marked stale. Carry task to tomorrow retains ID. Weekly review suggests delegation but changes no task until owner explicitly acts. Review creation and finalization require a confirmed server write.
