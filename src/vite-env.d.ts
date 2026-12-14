/// <reference types="vite/client" />

/**
 * Typed environment contract.
 *
 * Only VITE_* variables are exposed to the browser. The Supabase secret key is
 * deliberately absent from this interface so any attempt to read it from client
 * code fails to type-check.
 */
interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string
  readonly VITE_SUPABASE_PUBLISHABLE_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
