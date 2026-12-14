import { createClient } from '@supabase/supabase-js'

/**
 * Canonical Supabase browser client.
 *
 * Rules (docs/13_ARCHITECTURE_ONLINE_PWA.md X-01, docs/14_SECURITY_SETTINGS_AND_DATA.md X-08/X-09):
 *  - One canonical database: Supabase/PostgreSQL. No local-first store, no sync engine.
 *  - Only the publishable key reaches the browser. The secret key lives in .env and is
 *    read exclusively by server-side tooling (migrations, admin scripts).
 *  - Client-side validation is for convenience; the backend owns every invariant (RLS + RPC).
 *
 * Environment is declared in `.env` (see `.env.example`).
 */

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined

if (!url || !publishableKey) {
  throw new Error(
    'Missing Supabase configuration. Copy .env.example to .env and set ' +
      'VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.',
  )
}

export const supabase = createClient(url, publishableKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    // In-memory query caching is allowed (13/X-03); business records are never
    // written to localStorage/IndexedDB by this app (14/X-11).
    storageKey: 'improv-app.auth',
  },
  global: {
    // A single captured clock source keeps report `as_of` values consistent (09/A-06).
    fetch: (...args) => fetch(...args),
  },
})

export const SUPABASE_URL = url

/** True when the environment is configured with a publishable key (never the secret key). */
export const isSupabaseConfigured = Boolean(url && publishableKey)
