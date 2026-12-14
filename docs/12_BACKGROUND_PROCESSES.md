# 12 — Background processes, event handling and recovery

## 1. Execution model

The responsive PWA is online-only. Supabase stores all durable business data. No continuous browser process is required for timers. A closed or suspended browser does not stop a committed session; duration is derived from its server timestamp. Foreground/resume catch-up handles date boundaries and recurrence. Browser reminders while closed are not guaranteed; server scheduling is optional only if separately implemented.

## B-01 Lifecycle coordinator — R1

Cold launch: authenticate or restore valid web auth → fetch owner settings, server time, active session and required records → derive current civil day and Monday week → load relevant reports and check due items. If authentication or connectivity fails, do not pretend data or changes are current; offer retry. Resume/visibility change: refresh current active session, server time and relevant queries; check date rollover and due items. Reconnect: refresh authoritative records and resolve any uncertain request receipt; no background write replay. Closing the app does not stop timers; successful writes were already committed to PostgreSQL. Sign-out clears private in-memory query data. Do not depend on unload handlers.

## 2. Job catalog

| Job | Trigger | Work | Guarantee |
|---|---|---|---|
| Timer projection | Foreground tick, launch/resume | Derive elapsed from server start | No per-second database writes |
| Query refresh | Successful mutation, focus/resume, reconnect | Fetch current server state | No secondary authoritative store |
| Date rollover | Midnight/Monday boundary, resume | Update reporting periods and invalidate queries | No automatic stop or completion |
| Analytics invalidation | Changes, correction, plan revision | Rebuild affected ranges | Derived data is not authoritative |
| Overlap detection | Manual entry, correction, import | Validate intervals, flag historical overlaps | No silent truncation |
| Long session check | Resume, foreground tick | Flag configured threshold | Advisory only |
| Deadline check | Launch/resume, date change, query | Derive overdue/follow-up/revision due | No task state mutation |
| Recurrence (R2) | Template edit, launch/resume, requested horizon | Generate authorized missing occurrences on server | Unique occurrence key; bounded and idempotent |
| Review prompts (R2) | Configured cadence, launch/resume | Identify missing review | No auto-finalization |
| Season check (R2) | Date change/resume | Identify transitions | No unapproved target changes |
| Export (R2) | Explicit request | Consistent server snapshot | No automatic upload/share |

## B-02 Job lifecycle

Prefer derived queries and transactional commands over workers. For authorized recurring materialization, use a unique occurrence key and one transaction; retries cannot duplicate occurrences. Optional server-scheduled jobs, if implemented, use stable job keys, bounded retries, lease/lock where needed and sanitized error logs. Retry transient failures with bounded backoff; do not retry authorization or validation failures automatically. A failed optional job must not affect timer validity. No browser mutation queue, offline jobs, change feeds or reconciliation workers.

## B-03 Notifications (R2)

Opt-in daily planning/review, weekly review, due tasks, GATE blocks and long-session advisories. Owner chooses times, timezone and quiet hours. In-app prompts after refresh are sufficient for the initial release; optional web push requires permission and a separately configured backend. Never promise delivery when the browser is closed unless push is implemented and tested. Deduplicate per owner/type/period/schedule version; opening a notification never starts a timer or completes a task. Permission denial leaves core features usable. No sensitive lock-screen content by default.

## B-04 PWA lifecycle

Provide manifest, icons, HTTPS and installability for supported browsers. A service worker may cache static application assets only; authenticated API traffic must remain network-only. Do not cache private responses or store business records in browser persistence. An installed app without connectivity may show a connection-required message; writes and authoritative reads require the server. Safe application updates must not affect committed timer records.

## Acceptance

A failed server transaction leaves prior data unchanged. Reopening after midnight recovers a committed active session and recalculates reporting slices. Connection loss does not create phantom actions. Recurrence reruns create at most one occurrence per key. Denied notifications do not affect core tracking. No native app, background synchronization or local database is required.
