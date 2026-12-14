# 14 — Security, settings, privacy and data lifecycle

## X-08 Authentication [Retained]

Exactly one owner account provisioned in Supabase dashboard or secure administrative script. Email/password sign-in; no registration, invitations, social login, multi-profile selection or external Microsoft account. Password reset via owner/admin recovery outside app (as v2). Never hardcode credentials, commit passwords or ship service-role key. Public client project URL/anon key may be configured as intended; RLS is mandatory. TLS for cloud requests. Web session persistence per client auth library, with explicit shared-device caution. Do not log tokens, passwords or private notes.

Authentication and all application operations require connectivity. Refresh tokens through the auth library. If authorization fails, require reauthentication before reads/writes. Logout clears private in-memory state and auth session; it does not delete server data. If timer active, offer explicit successful stop or leave running; sign-out itself does not stop it. Restrict access to the provisioned owner only.

## X-09 Authorization and backend validation

All persisted rows owner-scoped, RLS policies check authenticated owner for read/write. Related records must share owner; foreign keys alone not sufficient if owner mismatched. Server command path checks permission and invariants; direct unrestricted table mutations forbidden for protected operations. Append-only corrections, finalized reviews and completed raw session core fields enforced server-side. Do not expose admin/service keys to client. Receipts/tombstones/audit records also owner-isolated. Test with second test account even though production supports only one owner. Session refresh and auth failure follow 13. No credential or personal data in error analytics.

## X-10 Preferences

Week start fixed Monday (not configurable), reporting timezone mode device-current inherited or owner-pinned optional, date/time display preference if needed, default category metadata, long-session advisory threshold, optional reminders/quiet hours (R2), recurrence horizon (R2). Settings changes versioned where relevant, stored centrally for consistent owner choices except inherently device-specific metadata and notification permission. Changing timezone recomputes live reports, not previous snapshots or scheduled instants. Affected future plan drafts may need regeneration; owner confirms. Setting weekly target is a domain operation, not just preference. No theme/UI design included.

## X-11 Privacy and browser storage

Collect only owner-entered commitments/tasks/goals/time/notes/plans and necessary operational metadata. No geolocation, app-use monitoring, contact scraping, microphone, screen capture, advertising or automatic telemetry with personal content. Optional assignee labels may be initials or roles. Use trusted browsers and secure login. Do not persist business records in IndexedDB, localStorage or service-worker caches. Auth library session storage is permitted; use HTTPS and clear private in-memory state on sign-out. Retain committed history by default; owner can export.

## X-12 Clear browser data and recover access [Retained + guardrails]

Clearing browser application data or signing out removes temporary state and auth credentials only, never server rows. Explain that unsaved in-memory drafts may be lost. Next authenticated online session reads all committed server records. Account deletion is deferred and separate from clearing browser data. Maintain database backups independently; do not imply that a live cloud database is itself a backup.

## X-13 Export and backup (R2 optional, proposed earlier if needed)

Owner chooses JSON full logical backup or CSV range export. JSON includes schema version, export timestamp, timezone/week start, canonical IDs, raw sessions, corrections, commitments/roles, tasks including tombstones as appropriate, goals, plans/reviews, settings . Never include auth tokens, passwords or service keys. CSV separate tables or ZIP with clear column names; effective sessions include raw ID, UTC timestamps, local date/zone, effective duration derived and excluded/conflict flags; aggregate report includes coverage and provisional status. Use consistent read snapshot, distinguish raw and effective. Do not send automatically; file remains local/user initiated. Import/restore from JSON deferred pending schema validation/dry-run, no blind duplicate import. Committed server data is authoritative; database backups and user exports are separate recovery measures. Periodically advise export only if owner enables reminders; no automatic uploads.

## X-14 Legacy migration

If previous app exists, inspect actual schema and backup before migration; prior documentation alone does not establish implementation or stored data. Preserve UUIDs and UTC raw sessions; map old commitment/task fields and flags to new normalized states; role null for historical sessions; preserve original notes/task title snapshots. Old cancelled sessions, if any, keep raw archival provenance outside active accounting or migrate to completed with explicit migration exclusion and audit reason only when valid endpoints exist; never invent missing end time. Preserve invalid/unresolvable records in quarantine for owner review. Remove legacy Microsoft integration code and credentials from new runtime; imported tasks already in data may be mapped to native tasks with provenance, not reconnected. Seed target rule effective migration week without retroactively asserting old targets. If migrating a real older installation, export any uncommitted legacy records separately for explicit review; do not carry forward its queue or synchronization engine. Fresh installation starts with empty actual history.

## Acceptance

Unauthorized test user cannot read/write owner rows or related entities. Expired auth requires reauthentication before changes. Service key absent from client bundle/logs. Clearing browser data leaves server records intact. Fresh online login retrieves committed history and audit chain. Export excludes secrets. Invalid legacy record quarantined, not silently assigned invented timestamp.
