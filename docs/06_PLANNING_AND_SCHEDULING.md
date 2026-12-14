# 06 — Planning, schedules and planned-vs-actual reconciliation

## P-06 Weekly plan workflow — R1

1. Choose week and timezone; load effective target rules and known fixed commitments.
2. Create or clone a draft with allocations for selected roots, optional roles and buffer. Cloning copies intentions, never actuals or completion state.
3. Identify important outcomes and eligible tasks for that week. Estimate load; compare with budget; protect time for time-critical commitments.
4. Resolve over-capacity and overlapping fixed time. Approve a version explicitly, recording target and budget snapshots. Only one version is current; old approved version is superseded, not deleted.
5. Create or update daily plans within weekly budget. Day plans need not allocate every hour. If sum of blocks exceeds root budget, show mismatch and require explicit budget revision or acknowledgement; capacity constraints still apply.
6. During execution, deviations are allowed. Record actual activity, not intended activity. Review difference at day's/week's end.

## P-07 Daily plan and time blocks — R1

A day plan belongs to a local date with timezone and optionally week plan. Select up to three suggested important outcomes (owner may choose fewer; no forced completion). Outcome is a task reference or explicit text if not yet a task. PlanBlock fields include start/end, category (commitment/buffer/unallocated), optional task/role, protected flag and provenance. Commitment blocks require commitment; buffer/unallocated must not attach tasks. Validate positive duration and local-day containment. Cross-midnight blocks are split at day boundary into linked records. No overlapping active planned blocks; detect conflict before save/approval and show affected intervals. Adjacent blocks are valid. Start/end are not actual timestamps. A 09:00–17:00 obligation may include breaks; do not automatically assume eight actual work hours.

Draft blocks can be moved/resized/deleted. Once approved, modifications create a new version, with prior intervals preserved. Reschedule creates a new block linked to original; mark old as rescheduled, not actual. Skip/cancel records reason optionally, leaves original baseline for review. Protected changes require reason. Future plans only may be created by copying previous plans; do not copy actual records. Plans may reference commitment-only work where task unknown. Inactive or moved references are stale and need correction, not deletion. A completed task linked to a future block prompts review but never removes the block automatically.

## P-08 Recurring obligations and exceptions — R2

Define an owner-authorized template: name, commitment, weekday set, local start/end, timezone, effective date range, optional role and exceptions. Two examples requiring owner confirmation: internship 09:00–17:00 on applicable December holiday workdays; college 09:00–17:00 on teaching days. No overlap assumed merely from dates: owner must enter exact internship/college transition and after-college work blocks. TARSR after 17:00 has no confirmed end time; leave flexible unless specified. Generate draft plan blocks only for dates in bounded requested horizon, with unique `(template_id, date, segment)` occurrence keys. Cross-midnight split retains same provenance. Holidays and skipped instances are exception records. Editing template affects future unapproved materializations only by explicit refresh; approved plans never silently change. Conflicts with other templates or manual blocks produce unresolved draft warnings, not automatic displacement.

## P-09 Starting work from a plan

Owner explicitly selects a planned commitment/task to start; invoke TimerService with optional plan_block_id. If another session is active, timer switch rules apply. If the current time differs from the block, start at actual now. Opening app during scheduled work never starts a timer. Ending a block does not stop the timer or complete a task. Starting a different activity is permitted even during protected time, with an optional factual mismatch prompt, never a restriction. Tracking requires connectivity; failed starts must not be represented as recorded work. A missed block remains planned until explicitly skipped/revised or derived as no matching actual.

## P-10 Plan comparison and attribution

Use the first approved version for baseline adherence and latest approved version for revised intention; label each. For a selected block, compute matching actual overlap by effective commitment and optional role. If task is specified, report task match separately; commitment match is primary. A session linked to block but outside its time is effort for the task/commitment, not on-time overlap. Actual inside buffer is unexpected activity; no actual inside buffer is unknown, not confirmed rest. Unknown/conflict inside blocks is separately reported; absence of recorded matching actual is not proof that planned work did not happen. For period total compare planned budget, sum of noncancelled blocks, actual attributed minutes and target. Never sum role and root minutes into a combined total. A plan spanning a changed reporting timezone uses stored instants for comparison, with original plan date/timezone visible in data.

## P-11 Plan status and rollover

Day state draft/approved/superseded; review finalized state is separate. A past plan does not become completed automatically. Carry unfinished tasks into a later plan only with owner selection; do not duplicate tasks. Weekly rollover retains previous plan, targets and review. New week may start without a plan and still record actuals. Missing plan = not planned, not zero productivity. Background date rollover invalidates queries and offers draft generation only when enabled.

## Acceptance

Plan 09:00–17:00 and 16:00–18:00 simultaneously → conflict; 17:00–19:00 adjacent is valid. Start a 17:00 block at 17:20 → actual starts 17:20. A plan edit at 18:00 cannot rewrite baseline 09:00 intentions. Template generated twice creates no duplicates. No scheduled block causes automatic timer or task completion.
