# 05 — Priority and capacity engine

## P-01 Weekly capacity [Expanded] — R1

A week has a finite elapsed time budget. Compute capacity from local week boundary instants, normally 168 hours. Represent sleep, meals, travel, leisure and fixed work as allocations, not subtract them twice. Each root commitment has an optional desired target, a planned budget (minutes actually reserved in the week) and actual recorded time. Role budget is a subset of its root. Unallocated budget is capacity minus root budget sum minus explicit buffer. A negative result is an over-allocation warning, not a negative time record. Unknown actual time is unrelated to unused planned budget.

Inputs: fixed Monday week start, reporting timezone, week dates, fixed commitments, target rules, role allocations, protected time, buffer, manually entered planned budgets. A draft may exceed capacity to support what-if planning; approval requires nonnegative remaining capacity and no role budget greater than its parent. If target sum exceeds capacity but planned budgets fit, allow approval with an explicit target infeasibility acknowledgement. A target is not a reservation. Planned budgets and actual time are always separate. Targets need not sum to 168h; owner may choose to budget a whole week or only relevant commitments.

For example (illustrative, not a prescribed schedule): sleep 56h, internship 40h, TARSR 18h, GATE 14h, skills 4h, personal/travel 21h leaves 15h. College 0h in this example because it represents holidays. Do not seed this as actual or approved plan. Actual internship weekdays and travel are unknown.

## P-02 Priorities [Expanded] — R1

Classify commitments as fixed obligations, protected priorities, flexible responsibilities or maintenance/rest. Owner may override on a per-week basis. Fixed time blocks are commitments already constrained by external schedules; protected time is a self-imposed reservation; neither implies automatically logged time. A protected block can be changed only by explicit action and reason. Never automatically sacrifice sleep or recovery to accommodate a deadline.

Task priority values low/normal/high/urgent are manual. Suggested ordering (not a hidden score): first fixed blocks currently due; then urgent or overdue tasks; then chosen daily focus outcomes; then other tasks by due date, manual priority and stable creation order. Within flexible time, surface an under-target protected commitment as an observation, not automatic task selection. Waiting/delegated tasks are excluded from executable suggestions unless follow-up is due. No deadline is not overdue. Owner can manually choose any valid task and is not required to accept suggestions.

## P-03 Seasonal priorities [Expanded] — R2

A season is a named period in which target preferences and priority classification change. Example: GATE preparation until the owner-confirmed February 2027 exam date, then a possible skills/placement season. The exam's exact date and post-exam plan are not known. Allow draft season with no end date, but require dates before applying automated effective rules; no guessed exam date. Active season windows may not overlap. Define effective targets per week (default first full week in season; boundary week owner chooses); season transition never rewrites prior targets. Expired season generates a review prompt, not changes to tasks or automatic career decisions. Target snapshots on approved plans survive season edit.

## P-04 Delegation and workload decisions — R2

For each open responsibility, owner chooses do/delegate/review/defer. Capacity review groups tasks by commitment, known estimates and unknown estimates, not by inferred hours. Estimated load = sum of estimates for executable tasks selected for the period; report count of unestimated tasks and delegated tasks separately. Compare planned flexible capacity with selected estimated work. Do not count delegated effort as personal allocation; include owner review/follow-up work if explicitly planned. If over capacity, suggest review, reduce scope, defer, delegate or adjust targets; changes must be confirmed. Do not assign tasks or message people automatically.

## P-05 What-if and recalculation

Draft adjustments recompute capacity instantly from current server data and in-memory draft. Compare draft to last approved plan. Saving a what-if draft does not change active plan. Approval snapshots target and budget values; later edits create revised versions. A week boundary rolls to a new draft only when explicitly requested/authorized through recurring configuration. Unknown tasks, unscheduled targets and unfixed obligations are clearly identified. R1 no automated optimizer, no weighted life score.

## Acceptance

A normal 168h week with 153h allocated leaves 15h; allocating 170h warns and blocks approval; a role's 3h does not add to a 10h parent budget; changing a GATE target for next week leaves old snapshots intact; a task with no estimate remains visible without claiming zero workload.
