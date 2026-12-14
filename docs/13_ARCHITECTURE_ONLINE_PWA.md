# 13 — Online web/PWA architecture and server persistence

## X-01 Architecture — owner-approved scope

One responsive web/PWA, usable from a desktop or phone browser. React, TypeScript, Vite, TanStack Query (temporary in-memory request state), optional Zustand for transient UI state, Supabase Auth and PostgreSQL. All business records are stored in PostgreSQL. No native Android/Flutter, Dexie, IndexedDB application database, local-first design, offline writes, deferred mutation queue, bidirectional sync, conflict merge, change-log cursor or device replication. Browser auth persistence and static PWA assets are not business-data storage.

```text
Browser / installed PWA -> authenticated API / transactional RPC -> PostgreSQL
                        <- committed response / query results <-
```

Direct reads and uncomplicated CRUD may use RLS-protected Supabase APIs; multi-entity or protected mutations use transactional RPCs or an equivalent authenticated backend. Never expose privileged credentials. Client-side validations are for convenience; backend owns all invariants. Database migrations checked into repository; apply to disposable development DB before production.

## X-02 Commands and atomic writes

Generate a stable UUID command ID for significant writes, particularly timer switching, corrections, plan approvals, review finalization and recurrence. Authenticate owner, validate fields and relationships, lock affected owner/entity scope, check existing receipt and request hash, execute all mutations and persist receipt in one transaction. If an identical command is repeated return its committed result; reuse with a different payload is rejected. If any step fails roll back all changes. Direct CRUD must also prevent duplicate creation (stable row IDs) and stale overwrite where material.

## X-03 Read and refresh behavior

Queries fetch authorized server rows or consistent aggregate snapshots. In-memory query caching for performance is allowed; disable persistence and automatic paused-mutation replay. Invalidate affected queries on confirmed writes; refresh active session and relevant data on launch, focus, resume, reconnect and explicit refresh. An outdated view never overrides server state. Optional realtime subscriptions may trigger refetch, but are not required for correctness; no replication system. Private cache cleared on logout. Do not present cached results as current during connection failure.

## X-04 Concurrent changes

Use row revisions or expected-state guards for consequential mutable records and immutable snapshots for history. Reject a stale write with a clear conflict response; fetch the current version and let owner explicitly retry with reviewed input. No automatic merge or last-write-wins for time corrections, approvals or other historical changes. A deleted task stays deleted; an old active session cannot be revived. Preserve raw session and finalized review invariants. Use owner locks for cross-row constraints.

## X-05 Global timer invariant

Exactly one active session at most per owner, enforced by a PostgreSQL partial unique index and transaction-level serialization (e.g. owner lock). Start/switch command supplies expected active session ID (or null). Compare it after locking; if changed, reject as stale and return/refetch current state. Capture one server UTC instant, close old session and create new session at the same instant. Stop references exact session ID, never a generic current timer. With two tabs or phones racing, at most one incompatible command succeeds; the other refreshes. A disconnected browser cannot start a new timer; the committed active session continues until a successful explicit stop/switch. Manual historical entries and corrections retain overlap validation and audit rules.

## X-06 Device access and recovery

On any supported browser authenticate and fetch current canonical data directly. Nothing needs to be restored from a client-side business database. Clearing browser data removes authentication and temporary assets, not committed records. Device loss cannot remove committed server records; database backup policy remains distinct from availability. A fresh browser can recover active timer and history while online. No offline application mode.

## X-07 Request failure handling

For unavailable network, expired auth or backend rejection, clearly report not saved (when known) or outcome uncertain (if a response may have been lost). Do not invent a committed timestamp or show a successful mutation before confirmation. Keep current draft only in memory if practical, with explicit retry; no durable pending operations. On uncertain outcome, look up receipt or retry identical command ID to recover result after connection returns. If ID lost due to browser restart, reload current records before new action; do not blindly duplicate. Where recording was missed during loss of connection, owner may use manual historical entry after reconnecting. Do not automatically backdate a retry. An existing committed session continues; elapsed display may be labelled estimated while disconnected.

## Acceptance

Test online CRUD, rollback of partial writes, safe lost-response retry, stale revisions, simultaneous browser starts, exact timer stop identity, refresh after another browser changes data, fresh login recovery, and network errors without local mutations. Verify no application data persistence in browser, no sync queue and no native build targets. Validate installation on supported web browsers; installation does not imply offline operation.
