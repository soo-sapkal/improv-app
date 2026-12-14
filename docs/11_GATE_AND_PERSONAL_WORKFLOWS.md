# 11 — Personal workflows for each life area

This file describes how the general modules serve the owner's stated life commitments. It does not introduce separate disconnected task systems. All workflows use the same tasks, plans, sessions, targets and reports. R1 uses generic features; domain-specific study records are R2. Examples are suggestions, not existing work records or confirmed schedules.

## G-01 GATE 2027 preparation

Create/confirm GATE commitment separately from general career skills. Owner enters actual examination date when known; February 2027 is known only at month granularity. An optional countdown uses civil dates and owner-confirmed date, not a guessed day. If no exam date, show unconfigured deadline and retain month note. Owner defines weekly target, protected blocks, topic list and preparation goals. No syllabus, weightings, coaching plan, or rank forecast provided by source; owner may enter actual topics manually. Study plan uses explicit goals, milestones and tasks (study concept, practice questions, revise, attempt mock). Time recorded against GATE is actual study effort, not proof of mastery.

### Study tracking (R2)

Topic tree: subject label, topic label, optional parent topic. State not_started/in_progress/studied/needs_revision/revised; owner controls transitions, no state changes based solely on time. Optional last_studied_at derived from explicitly linked sessions; last revision from explicit revision event. Set revision due date manually; no enforced spaced repetition algorithm. Topic status and due dates can be changed with reason/notes. Archive removed topics; report denominators exclude archived topics and indicate owner-entered coverage, not official syllabus completeness.

PracticeRecord: topic/subject, practice type (questions, past questions, mock, other), date, attempted/correct if relevant, score/max if relevant, optional session link and notes. Nonnegative counts; correct <= attempted; score may be negative if owner records such a marking scheme; max >0; no invented scores. Record independent of duration; don't create time session merely because practice recorded. Avoid double counting when session link exists. Aggregate accuracy and scores per 09; show missing metrics rather than zero.

Weekly GATE review: target vs actual, study/practice/revision distribution if owner categorizes tasks, topic status, upcoming revision dates, mock history, remaining capacity. Decide next topics and blocks manually. If approaching exam, show deadline and remaining days, not an automatic intensive schedule. After exam, owner may end preparation season, pause or archive GATE while retaining history. No assumed results.

## G-02 College

Root commitment for lectures, practicals, assignments, exams and academic projects. Owner may add roles or goals if useful; no forced subject taxonomy. Ordinary 09:00–17:00 is a known schedule pattern, not confirmed weekdays or continuous effort. Schedule template requires applicable dates; actual time tracked independently. Tasks for deadlines, assignment milestones, exam preparation. Mark submitted work complete explicitly; record actual time outside college hours under College if appropriate. College assignments and GATE topics can concern same subject but each minute has one primary commitment. No duplicate tracking; owner classifies purpose.

## G-03 Internship

Root commitment for college-based web development internship. Current December holiday window 09:00–17:00; actual days, end date and later after-college arrangements not known. Owner confirms recurring schedule and exceptions. Create tasks for deliverables, deadlines and learning tied to internship. Start/stop according to actual work, record breaks separately if desired. Completion independent of hours; weekly report compares actual and fixed planned obligation, deliverable status, overruns. When teaching resumes, revise templates and review capacity instead of carrying holiday plan unchanged. No timesheet submitted externally and no employer access.

## G-04 TARSR

Root with Executive Director, Editorial Lead and Ground Station Engineer roles. Role-specific tasks and targets, optional goals. Executive Director: management, planning, coordination, delegation and reviews. Editorial Lead: editorial planning, content and communication tasks. Ground Station Engineer: ground station software development and technical tasks. Generic project work without role is allowed under root. Track actual role switches even if same team commitment. Meetings classified by primary purpose; do not assign same interval to three roles. If role changed mid-work, switch session or correct after stop.

Delegation workflow (04): management tasks that require another member's execution can be delegated; record owner handoff and follow-up tasks and time, not assignee's work. Editorial work can be batched or delegated by owner; technical work can be protected with dedicated blocks if capacity allows. Weekly review identifies how much time was management vs editorial vs engineering, and waiting/delegated responsibilities. No external team access, automated communication or technical rocketry procedures included; this is personal time and responsibility management.

## G-05 Skills & Career

Separate from fixed college/internship and time-critical GATE. Owner defines skills, placement preparation, programming practice or personal projects as goals/tasks. Targets can be lower in exam season and revised later; no enforced minimum. Track learning and output separately. A web-development internship task remains Internship by default rather than duplicate Skills, even if skill growth occurs. If owner decides primary purpose differs, choose a single category. No automatic career path recommendations or job searches.

## G-06 Personal life and time maintenance

Sleep, personal/rest, travel/transition are suggested commitments. Timer or manual entry supports them as normal actual activity. Weekly capacity includes them even when no task/goal. Personal time is not labeled as unproductive. If owner does not want sensitive details, log category only. Unknown gaps can remain unknown. No health tracking, diagnosis or location monitoring. Protect rest through owner-chosen budget and actual awareness; no automatic sleep schedule. Personal tasks optional.

## G-07 Example week transition

Holiday mode: confirm internship workdays, TARSR blocks and chosen study target; reserve meals/travel/sleep, leave buffer. When semester starts, owner ends internship holiday template, activates College schedule and confirms new internship availability; detects conflicts and adjusts flexible team work and GATE blocks. Old targets, actuals and plans remain unchanged. Owner may choose a new season after GATE. Review action proposes changes, explicit approval applies them.

## Acceptance

GATE date unknown does not produce fake countdown; study completion requires owner action. Same interval cannot count under College and GATE. TARSR totals aggregate all three roles plus direct time. A delegated editorial task does not add assignee time to owner's log. Holiday template change does not rewrite historical plans. Generic R1 can handle each workflow without R2 features.
