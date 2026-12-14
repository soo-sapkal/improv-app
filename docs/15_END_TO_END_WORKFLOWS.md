# 15 — End-to-end system workflows

All times and sample records in this file are illustrative, not the owner's observed data. These scenarios connect feature contracts; they are not screen designs.

## W-01 First setup and baseline

Precondition: owner account provisioned, fresh PWA. Authenticate online and fetch canonical records from Supabase. If no commitments, offer suggested inventory (03), owner selects roots and TARSR roles. Do not generate actual history, targets or unapproved schedules. Owner confirms desired weekly targets, chooses time-zone (weeks always begin Monday), and optionally begins a seven-day time audit. Start tracking immediately; planning optional. During audit, capture actuals and backfill forgotten periods; end with review of time distribution, unknown coverage and feasible targets. Outcome: trusted baseline, not artificial performance data. Retry setup with same command IDs without duplicate roots.

## W-02 December internship day

Owner confirms workday schedule 09:00–17:00, personal obligations and chosen study blocks. Draft plan reserves internship, flexible TARSR and GATE, with travel/rest/buffer. Resolve conflicts before approving. At actual 09:05 start Internship, no task necessary. At lunch switch to Personal & Rest; switch back afterward. At 17:10 start TARSR/Executive Director, automatically stop internship at same instant. At 18:00 switch to Ground Station Engineer with a task. At departure stop or switch to Travel. At home start GATE when actually studying. Each command commits a server transaction; no automatic transitions by clock. Review compares approved plan and actual, marks unknown periods and carryover tasks. If internship overran, report variance and let owner decide future schedule.

## W-03 Multiple TARSR responsibilities and delegation

Create management task under Executive Director, editorial deliverable under Editorial Lead, ground station task under Ground Station Engineer. Owner chooses to delegate editorial deliverable, records assignee label and follow-up date, state waiting. Track handoff under actual role. Later mark waiting_review when submitted; owner records review time, returns for changes or accepts. Completion explicit. Ground station task remains independent. Weekly report includes root TARSR actual and role subtotals; no team member hours are added. If owner changes role mid-session, switch session even if root unchanged. If same-role task changes without switch, final-task limitation applies.

## W-04 GATE priority and weekly budget

Owner enters exam date if confirmed, sets target and study goals. Week budget includes sleep, fixed work, team and personal time; select feasible study blocks. An excessive draft is flagged before approval. During week actual study sessions accrue, topic state changes only when owner confirms study outcomes. If target below desired progress, review shows shortfall and remaining capacity, qualified by coverage. Owner decides whether to delegate flexible team work, adjust study block or accept lower target; never automatic. At exam date, season review prompt; owner revises next priorities. No assumed exam result.

## W-05 Forgot timer and correction

Owner begins GATE at 21:00 but forgets stop; reopens next morning. Running duration reconstructed from start, long-session advisory. Owner stops at current time, then corrects effective end to actual remembered end with reason. Preview affected days, overlaps and target totals; confirm. Raw session preserved with original end, correction stored. Gap after effective end becomes unknown. Owner records sleep manually if known, no invented time. Review snapshot stale if already finalized; create revised review if desired. Correction requires effective revision and preserves audit chain.

## W-06 Concurrent connected browsers

Laptop has active Internship. Phone opens the PWA and reads that session. Laptop and phone attempt competing switches with the same expected active ID. Server accepts one atomic switch, rejects the stale request; second browser refreshes and owner may deliberately switch again. No simultaneous active records. Historical overlap from an import or explicitly reviewed manual correction remains visible and is never counted twice.

## W-07 Day/week review and changed plans

On Sunday evening owner reviews the current Monday–Sunday week through the present instant (final full-week review available after Monday midnight), actual, target, plan and coverage. Owner identifies time displaced by management, chooses review actions and next week's targets. Finalize snapshot; create next draft with revised target rule effective next week. At Monday schedule changes, revise approved plan and preserve baseline. Actual timer unaffected. Later correct previous week's missing time: previous review unchanged, live analytics updated, stale indicator, optional new review version. No retroactive rewriting of targets or baseline intentions.

## W-08 Semester transition

Owner confirms teaching resumes and applicable college workdays; end December internship template and create teaching schedule. Set after-college internship availability and team work blocks only when known. Draft generation identifies overlaps and insufficient protected GATE capacity. Owner modifies flexible allocations and approves. Old December records remain reportable. No fixed assumption of commute, weekend or internship hours beyond supplied pattern.

## W-09 Network/auth/request recovery

Timer runs while connection disappears or token expires. No new write can be confirmed until online and authenticated; original committed session continues. On reconnect refresh auth, query current active session and resolve any uncertain request using its command ID. A transaction failure leaves old committed state intact. If a response was lost after commit, retry the same ID, not a fresh start. Missed activity can be entered manually after recovery. Sign-out clears browser state, not server data; fresh login loads committed records.

## W-10 Task deletion/move and history

Task recorded under TARSR has completed session. Owner moves task to another commitment; previous time stays TARSR and snapshot shows historical title, future block flagged stale. Later task deleted: tombstone, referenced session live task link cleared with snapshot retained, history unchanged. Stale update cannot resurrect task. Archived commitment remains reportable; no start against inactive commitment.
