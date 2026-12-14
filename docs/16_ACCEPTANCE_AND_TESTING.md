# 16 — Acceptance criteria, testing and release gates

## 1. Test approach

Unit test pure validators, interval projection, capacity, date boundaries and analytics. Integration tests use disposable PostgreSQL/Supabase, real transactional RPCs, an unauthorized test user, deterministic clocks and two connected browsers. Test installation and online operation of the PWA, network failure, lost responses and fresh browser login. No UI visual acceptance criteria. Never run destructive tests against production data.

## 2. Feature traceability matrix

| Test ID | Feature | Given / action | Expected result | Release |
|---|---|---|---|---|
| AT01 | C-01 | blank name, negative target | reject, no mutation | R1 |
| AT02 | C-01/02 | deactivate parent with active timer | require explicit stop; no silent truncation | R1 |
| AT03 | C-01 | deactivate after stop, reactivate | open tasks archived; no auto-unarchive; history preserved | R1 |
| AT04 | C-02 | 2h role A + 1h role B + 1h direct | root 4h, role/direct sum 4h | R1 |
| AT05 | C-05 | target changed next week | prior week target unchanged | R1 |
| AT06 | T-01 | create without commitment / mismatched role | reject | R1 |
| AT07 | T-01 | complete task while tracking | task archived from active list, timer unaffected | R1 |
| AT08 | T-01 | move task then delete, referenced by session | historical commitment/title retained; tombstone | R1 |
| AT09 | T-01 | due date-only today at noon | not overdue until next local day | R1 |
| AT10 | T-02 | all tasks completed, goal active | goal not auto-achieved | R2 |
| AT11 | T-03 | delegate, review, accept | waiting until explicit acceptance, no assignee time | R2 |
| AT12 | T-04 | generate same recurrence twice | one occurrence, archived occurrence not resurrected | R2 |
| AT13 | P-01 | normal 168h, 153h allocations | 15h remains; role not double-counted | R1 |
| AT14 | P-01 | 170h allocations | draft allowed, approval blocked | R1 |
| AT15 | P-03 | overlapping seasons / unknown end | no conflicting active rules; unknown date stays unknown | R2 |
| AT16 | P-06/07 | overlapping blocks then adjacent blocks | conflict first; adjacent valid | R1 |
| AT17 | P-07/10 | revise approved block | baseline intact, revised version separate | R1 |
| AT18 | P-09 | scheduled start arrives | no automatic timer | R1 |
| AT19 | P-08 | generate template twice, add exception | no duplicate; exception respected; approved plan unchanged | R2 |
| AT20 | S-01 | start new commitment with active timer | same instant stop/start, one global active | R1 |
| AT21 | S-01 | invalid start, duplicate command, stale stop | old timer preserved; replay idempotent; stale stop not applied to other timer | R1 |
| AT22 | S-01 | change task mid-session | start unchanged; final-task attribution documented | R1 |
| AT23 | S-02 | kill app, reboot, reload | recover elapsed from persisted start | R1 |
| AT24 | S-03 | manual entry future/negative/overlap | reject or explicit conflict review; no silent overlap | R1 |
| AT25 | S-04 | correct end/commitment, exclude/restore | raw immutable, projection/audit updated | R1 |
| AT26 | S-04 | stale correction revision | reject and refresh, no overwrite | R1 |
| AT27 | H-01 | 23:30–01:30 | 30m/90m slices, one raw row | R1 |
| AT28 | H-02 | 09–11 plus 10–12, full 24h day | 2h attributed + 1h conflict + 21h unknown | R1 |
| AT29 | H-03 | today noon, no sessions | 12h elapsed unknown, future not unknown | R1 |
| AT30 | H-05 | DST short/long day, Monday boundary | exact capacity; old snapshot stable | R1 |
| AT31 | A-01/02 | custom range, zero target, partial week | N/A where appropriate; WTD vs full target | R1 |
| AT32 | A-02 | 5h actual, 14h target | difference −9h, 35.714% | R1 |
| AT33 | A-05 | low coverage, below-target observation | qualified fact, no productivity score or auto task | R1 |
| AT34 | A-03/G-01 | no syllabus, practice 7/10 and 4/5 | owner-defined coverage, accuracy 11/15 | R2 |
| AT35 | R-03/04 | finalize then correct old session | original review immutable, live stale flag | R1 |
| AT36 | R-04 | carry task, create next plan | same task ID, new plan, no auto edits | R1 |
| AT37 | G-01 | exam date unset | no invented countdown | R2 |
| AT38 | B-01/02 | server transaction fails midway | all changes and receipt or neither | R1 |
| AT39 | B-01 | midnight while suspended | recovered active timer continues; slices refresh | R1 |
| AT40 | B-03 | notification denied, quiet hours | core unaffected, no auto starts | R2 |
| AT41 | X-01 | network off | no new committed writes; existing timer continues; connection-required status | R1 |
| AT42 | X-02/03 | lost response, retry same op | receipt replay; no duplicate | R1 |
| AT43 | X-03 | resume after another browser changes data | fetch current server state | R1 |
| AT44 | X-04 | stale update after task deletion | no resurrection | R1 |
| AT45 | X-04 | stale active update after stop | raw completed stays completed | R1 |
| AT46 | X-05 | concurrent connected browsers | one global active; stale command rejected | R1 |
| AT47 | X-06 | fresh authenticated browser | all committed history and active timer fetched | R1 |
| AT48 | X-08/09 | token expires and second user tries access | reauth required, RLS denies unauthorized access | R1 |
| AT49 | X-11/12 | clear browser data | unsaved draft warning; server records unaffected | R1 |
| AT50 | X-13 | export data | consistent snapshot, no secrets | R2 |
| AT51 | X-14 | legacy cancelled/invalid records | preserved/excluded or quarantined; no invented end | If migrating |
| AT52 | X-07 | network response uncertain | show uncertainty; check receipt before retry | R1 |
| AT53 | X-02 | remote multi-entity batch fails mid-operation | all or nothing | R1 |
| AT54 | A-04 | missing days, rolling window | report coverage; no invented zero actual | R2 |
| AT55 | C-03/P-04 | unknown estimates, delegated tasks | unknown count separate; delegated effort not owner load | R2 |
| AT56 | P-10 | match plan 09–10, actual 09:30–10:30 | 30m matching overlap, 1h actual | R1 |
| AT57 | S-02 | clock moves backwards | no negative duration, explicit error | R1 |
| AT58 | X-08 | logout while running then login | explicit leave/stop choice; durable session; private cache cleared | R1 |
| AT59 | H-02 | correction moves session into selected range | new range includes effective session | R1 |
| AT60 | X-04 | concurrent plan approvals/reviews | explicit conflict; no lost finalized snapshot | R1 |

## 3. Property/invariant tests

For randomly generated valid intervals and timezones: attributed + provisional + conflict + unknown equals elapsed; all values nonnegative; child/direct sums equal root; adjacent subranges preserve totals; corrections never change raw data. Retried command IDs cannot duplicate effects. All accepted writes preserve ownership and relationships. Approved plans do not overlap and have one current version per period. Concurrent timer starts cannot produce multiple active rows. Weeks always start Monday.

## 4. Failure and performance tests

Simulate migration failure, dropped requests/responses, revoked auth, network toggling, clock change, stale views, browser race and server constraint rejection. Test representative multi-year data and measure online command/report latency; record network conditions. Profile database queries and indexes if necessary; do not sacrifice correctness. Verify no persistent browser business database, deferred write replay or native application target.

## 5. Definition of done

R1: all mandatory R1 tests pass or documented owner-approved exception; online web/PWA install verified; core tracking, history/corrections, planning/reviews and server persistence work together; RLS verified. R2: R1 regression suite remains green; goals/recurrence/season/delegation/study modules have migrations and acceptance tests. R3 is optional web-only enhancements, not a native app. For each release provide test evidence, backup/migration notes, issue list and owner walkthrough. No claim of completion until implementation and testing occur.
