# 09 — Analytics, observations and decision support

## A-01 Range queries [Retained] — R1

Presets Today, Yesterday, This week, Last week, Last 30 days and custom inclusive civil dates. Last 30 days includes today and preceding 29 dates; today clipped at now. Weeks start Monday. Future range allowed for planning only; actuals clipped to elapsed time. Validate end >= start and timezone. Return explicit range boundaries, generated_at, data freshness, provisional flag, unknown/conflict coverage, confirmed actuals, plan availability and target applicability. Filters by commitment, role, task and session source; filtered totals must not masquerade as full-day unknown time. Global coverage remains whole-range measure, even when filtering a commitment.

## A-02 Metrics definitions

| Metric | Definition / caveat |
|---|---|
| Total attributed time | Sum of uniquely attributed effective intervals in range (confirmed and active provisional separate) |
| Commitment actual | Uniquely attributed seconds for that commitment, includes all roles |
| Role actual | Subset of root; null role reported as direct root |
| Tracked share | Commitment actual / total attributed; undefined if denominator 0 |
| Time share of life | Commitment actual / elapsed capacity; excludes unknown/conflicting from numerator |
| Coverage | (attributed + conflict) / elapsed, alongside clean attribution fraction |
| Weekly target | Effective target snapshot for exactly one full selected calendar week; for current week target still full week |
| Target difference | Actual minutes − target minutes; negative is below target |
| Target attainment | Actual / target × 100; unset target => N/A; may exceed 100% |
| Planned budget variance | Actual − approved planned budget (same week) |
| Scheduled variance | Actual − scheduled commitment block minutes in range |
| Matched planned time | Intersection of matching actual and approved plan blocks (06) |
| Task effort | Effective attributed time with compatible task reference; R1 final-task attribution caveat |
| Tasks completed | Unique tasks with completion in range per 04; not inferred from time |
| Unknown / conflicting | Interval totals from 08, not work categories |

Target comparison only for exact full calendar-week selection (including current week-to-date actual). For other ranges N/A, not zero. If no plan, use target rule history for week; no target => N/A. Current partial week may show remaining target minutes max(target−actual,0), without implying owner should compensate immediately. Report actual-to-date vs full target with elapsed week and remaining capacity context. For comparisons spanning multiple weeks, R2 may show separate weekly rows, not multiply current target backwards. Commitment/role name changes preserve ID grouping. Inactive commitments with historical activity included. Root rows never aggregate alongside child rows as additive grand total.

## A-03 Goal and study reports — R2

Goals by state, deadline and explicit progress mode. Milestone coverage achieved/eligible with denominator. Task outcomes separate. GATE topics by subject and owner state; revision due counts and practice metrics from actual PracticeRecords. Accuracy = sum correct / sum attempted for compatible records, denominator >0; don't average percentages blindly. Mock scores show score/max and date, no predicted rank or exam outcome. If no syllabus imported, do not claim complete coverage of GATE syllabus. Show study time under GATE and task/subject breakdown only when explicitly associated.

## A-04 Trends — R2

Seven-day/30-day rolling attributed time, per-week totals, weekday patterns, role distribution and estimate-vs-actual for completed tasks with known estimates. For averages report number of eligible days, coverage and whether active day included (default exclude current incomplete day). Unknown days cannot be assumed zero actual work; report recorded averages plus coverage. Compare like-for-like windows and same time-zone rules. Flag changes to targets/season/coverage when comparing. No trends or forecast inferred from insufficient data; show raw observations.

## A-05 Deterministic observations — R1 basic, R2 expanded

Evaluate factual rules on authoritative server data after changes and on review request. Examples: `GATE actual 5h vs target 14h, 9h below full-week target` (sample only); `TARSR actual 22h vs planned 12h, +10h`; `planned allocations exceed weekly capacity by 2h`; `three tasks overdue`; `two overlapping time intervals require review`; `today has 90m unknown`. When week incomplete, phrase as progress/remaining, not failure. If coverage poor or unresolved conflicts, qualify time comparisons as provisional; suggested configurable low-coverage threshold, default 80%, advisory only. Never produce moral judgment or composite productivity score. Link observation to underlying range and evidence IDs. Deduplicate by rule + period + subject, update on change; disappear when condition resolved, preserve review snapshot. Observations are derived, not automatic tasks or edits. Owner may explicitly convert an observation into review action/task, adjust plan or dismiss for period.

## A-06 Query consistency and report lifecycle

Use one captured `as_of` per report so all active calculations agree. Build projection in consistent server read transaction or snapshot. Cache by range, timezone, week start, data revision, plan/target version and time-dependent bucket if active; invalidate on mutation/refetch/correction/settings/rollover. Return empty data states separately from computation errors. Export optional CSV/JSON in 14. Reports require current authorized server data; label stale in-memory results and connection errors explicitly. No sensitive analytics in diagnostic telemetry.

## Acceptance

5h actual, 14h target => −9h, 35.714% attainment; no target => N/A. Root 5h with role 2h and direct 3h => 5h, not 7h. For Tuesday of current week, target remains 14h and comparison says week-to-date. Overlapping 1h excluded from attributed totals and shown as conflict. Custom 3-day range shows no weekly-target percentage. Missing plan distinct from planned zero.
