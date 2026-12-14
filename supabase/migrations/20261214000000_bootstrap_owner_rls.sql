-- ============================================================================
-- 00001_bootstrap_owner_rls.sql — improv-app (Personal Life OS)
--
-- Stage 0/1 foundation (docs/17_BUILD_ORDER_AND_DECISIONS.md).
-- This migration does NOT implement domain features. It establishes the
-- conventions that every later table must follow:
--
--   1. UUID primary key generated for the row (02 §1: client-generated UUIDs).
--   2. `user_id` owner scoping on every persisted entity (02 §1, 14/X-09).
--   3. `created_at`, `updated_at`, `revision` server-assigned starting at 1 (02 §1).
--   4. RLS enabled with an owner-only policy; foreign keys alone are never
--      sufficient to prove ownership (14/X-09).
--   5. `updated_at` maintained by trigger so clients cannot forge it.
--
-- Invariants owned by the database (not the client):
--   - Exactly one active WorkSession per owner  -> partial unique index (13/X-05).
--   - Append-only corrections / finalized reviews -> enforced when those tables
--     are created in Stage 2/3; do not add UPDATE paths for them.
--
-- Apply with:  npx supabase db push        (after `npx supabase link`)
--         or paste into the Supabase Dashboard SQL Editor.
-- ============================================================================

create extension if not exists pgcrypto with schema extensions;

-- --------------------------------------------------------------------------- 
-- Shared trigger: keep updated_at honest.
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Shared helper: the authenticated owner for the current request.
-- Single-owner product, but written generically so RLS reads the same way
-- on every table:  where user_id = public.current_owner_id()
-- ---------------------------------------------------------------------------
create or replace function public.current_owner_id()
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select auth.uid();
$$;

-- ---------------------------------------------------------------------------
-- OwnerSettings — docs/02 §1 entity catalog (R1 entity).
-- First-run preferences only; a weekly target is a domain operation, not a
-- preference (14/X-10), so targets live in target_rules instead.
-- ---------------------------------------------------------------------------
create table public.owner_settings (
  id                            uuid primary key default gen_random_uuid(),
  user_id                       uuid not null references auth.users (id) on delete cascade,
  reporting_timezone_mode       text not null default 'device'
                                  check (reporting_timezone_mode in ('device', 'pinned')),
  -- Only meaningful when mode = 'pinned', e.g. 'Asia/Kolkata' (08/H-05).
  reporting_timezone            text,
  long_session_threshold_minutes integer not null default 240
                                  check (long_session_threshold_minutes > 0),
  low_coverage_threshold_percent integer not null default 80
                                  check (low_coverage_threshold_percent between 0 and 100),
  recurrence_horizon_days       integer not null default 7
                                  check (recurrence_horizon_days > 0),
  onboarding_completed          boolean not null default false,
  created_at                    timestamptz not null default now(),
  updated_at                    timestamptz not null default now(),
  revision                      integer not null default 1,
  constraint owner_settings_reporting_timezone_check
    check (
      reporting_timezone_mode = 'device'
      or (reporting_timezone_mode = 'pinned' and reporting_timezone is not null)
    ),
  -- One settings row per owner (02 §1: every entity carries both id and user_id).
  constraint owner_settings_user_id_key unique (user_id)
);

comment on table public.owner_settings is
  'Owner-scoped settings. Reporting timezone mode, advisory thresholds, onboarding flag (docs/02, docs/14/X-10).';

-- No extra index: the unique constraint on user_id already provides the lookup
-- path, and this table has exactly one row per owner.

create trigger owner_settings_set_updated_at
  before update on public.owner_settings
  for each row execute function public.set_updated_at();

-- Every revision bump happens server-side via this trigger so optimistic
-- concurrency guards (13/X-04) can compare `revision` honestly.
create or replace function public.bump_revision()
returns trigger
language plpgsql
as $$
begin
  new.revision = old.revision + 1;
  return new;
end;
$$;

create trigger owner_settings_bump_revision
  before update on public.owner_settings
  for each row execute function public.bump_revision();

-- ---------------------------------------------------------------------------
-- RLS: owner-only read/write. No anonymous access, no service-role usage
-- from the browser (14/X-08, 14/X-09).
-- ---------------------------------------------------------------------------
alter table public.owner_settings enable row level security;

create policy "owner reads own settings"
  on public.owner_settings
  for select
  using (auth.uid() = user_id);

create policy "owner inserts own settings"
  on public.owner_settings
  for insert
  with check (auth.uid() = user_id);

create policy "owner updates own settings"
  on public.owner_settings
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Deliberately NO delete policy: settings rows are versioned, not destroyed.
-- Never hard-delete historical records through standard commands (02 §6).

-- ---------------------------------------------------------------------------
-- Provisions the single owner row on first sign-in.
-- The owner account itself is provisioned in the Supabase dashboard or by a
-- secure admin script — there is no in-app registration (14/X-08).
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_owner()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.owner_settings (user_id)
  values (new.id)
  on conflict (user_id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_owner();

-- ============================================================================
-- End of bootstrap. Next migrations (Stage 1) add, in build order:
--   commitments, roles, tasks            (docs/03, docs/04)
--   target_rules                         (docs/03 C-05, docs/05 P-01)
-- Stage 2 adds work_sessions + the partial unique index enforcing exactly one
-- active session per owner, session_corrections and command_receipts
-- (docs/07, docs/13/X-02, docs/13/X-05).
-- ============================================================================
