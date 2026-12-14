# 08 — Complete life accounting and history

## H-01 Civil-day timeline [Retained + Expanded] — R1

Day boundaries are start of selected civil date and start of next date in reporting timezone. Past day capacity is full elapsed interval (usually 24h); today capacity-to-date ends at min(now,next midnight), future days have zero elapsed capacity and no actual time. Remaining future time today is separate, never unknown past time. Queries use effective sessions after accepted corrections; clip each interval to requested range. Active intervals use now and are marked provisional. Excluded sessions do not contribute. Store no separate day rows or persisted duration as authoritative history. Daily slices are ephemeral query results referencing raw session IDs. For day/week/custom range use inclusive local start date and exclusive next-day end. Half-open endpoints prevent double-counting.

## H-02 Interval accounting algorithm

1. Resolve effective records; ignore excluded and invalid records (report invalid data error separately). Include active candidates provisionally. Intersect with elapsed query range.
2. Sort all start/end boundaries and sweep atomic subintervals. An interval with zero records is Unknown; exactly one record is Attributed to its commitment and optional role; two or more records is Conflicting (even if same commitment) until owner resolves. Zero-length records remain in history but add no duration.
3. Accumulate attributed confirmed/provisional seconds separately; accumulate conflict and unknown seconds; retain interval labels and source references. Compute `elapsed = attributed_confirmed + attributed_provisional + conflicting + unknown`. Known coverage = attributed confirmed + provisional + conflicting (recorded, not necessarily verified); distinguish clean attribution from coverage. Never sum raw overlapping durations for actual totals.
4. Role subtotal + direct root subtotal = root total; sum root totals = attributed time. Round only for display/export formatting; do not allow independent rounding to corrupt exact totals.

Example for past 24h day: 8h sleep, 8h internship, 3h TARSR, 1h GATE and 2h personal = 22h attributed, 2h unknown. If 1h of TARSR and GATE overlap within recorded intervals, classify overlap as conflicting 1h, not 2h attributed. Example records are fictional for testing only.

## H-03 Unknown time and gaps

Unknown means no accepted record for a past interval. It is not synonymous with wasted time, leisure, inactivity or work. No automatic classification from screen usage, location, schedule or idle state. Provide gaps as intervals with start/end/duration; owner can add manual record for part/all of gap or leave it unknown. Recompute immediately after entry/correction. If no records for a completed day, entire day is unknown; distinguish absence of data from tracked zero work. A current active session covers elapsed time provisionally; no unknown future. Sleep, meals, travel and rest can be logged like any commitment; no default eight-hour sleep autofill. Initial time audit can record 7 days without attempting behavior changes; owner chooses start date.

## H-04 History retrieval and navigation

Retrieve by date, adjacent day, week, custom interval, commitment/role, task and source. Daily history includes chronological slices, actual totals, unknown/conflict intervals, raw vs effective audit references, active status and plan comparison if present. Seven-day navigation is supported as a date-query capability, not UI layout. A session spanning days appears in each relevant day's slice, original ID remains same. Use overlapping query criterion `started_at < range_end AND (ended_at IS NULL OR ended_at > range_start)` on effective endpoints, not just start date. Correction overlays that move raw intervals into range must be found; maintain derived index or query all affected overlays. An export includes original timezone preference and UTC instants (14).

## H-05 Reporting timezone

Inherited default is device current timezone at query time. UTC source never changes; moving timezone can change date/week attribution. Pinned owner reporting timezone is a proposed option (e.g. Asia/Kolkata if owner selects it), shared across devices. Review snapshots store exact timezone and boundaries, so historical review does not shift on travel. Date-only task deadlines use reporting zone; obligation templates and approved plans store their own zone. All live reports, targets and future plans use Monday–Sunday weeks; frozen historical snapshots are preserved. For DST, construct next civil midnight rather than add 24h.

## H-06 Corrections and reconciliation

On correction, recompute union of old and new affected days and weeks; previous finalized reviews become stale relative to current data but remain immutable; owner may create revised review. Resolve overlapping records via 07 and 13, then regenerate gap and coverage metrics. Timeline is not required to have 100% coverage to finalize review; note coverage and unresolved issues. Never fabricate data to balance accounting.

## Acceptance

23:30→01:30 session yields 30m first day, 90m second. Today at noon with no records yields 12h unknown in ordinary timezone, not 24h. Adjacent intervals do not conflict; 09–11 and 10–12 produce 2h attributed + 1h conflict and 21h unknown on a full 24h day. Sum of role and direct root equals root; sum of categories + unknown/conflict equals elapsed. DST fixture must balance 23/25h days.
