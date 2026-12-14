import { useQuery } from '@tanstack/react-query'
import { SUPABASE_URL, isSupabaseConfigured } from './lib/supabase'
import './App.css'

/**
 * Bootstrap shell — deliberately not a product screen.
 *
 * docs/17_BUILD_ORDER_AND_DECISIONS.md §1: "Do not design screens in this phase."
 * This component only proves the toolchain is wired: environment loaded, Supabase
 * reachable, spec reachable. Feature UI is built later per the build order.
 */
function App() {
  const health = useQuery({
    queryKey: ['supabase-health'],
    queryFn: async () => {
      const res = await fetch(`${SUPABASE_URL}/auth/v1/health`, {
        headers: { apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY },
      })
      if (!res.ok) throw new Error(`Supabase auth health -> HTTP ${res.status}`)
      return (await res.json()) as { version: string; name: string }
    },
    retry: 1,
    staleTime: 60_000,
  })

  const checks = [
    {
      label: 'Supabase environment',
      ok: isSupabaseConfigured,
      detail: isSupabaseConfigured ? SUPABASE_URL : 'missing VITE_SUPABASE_* in .env',
    },
    {
      label: 'Supabase Auth reachable',
      ok: health.isSuccess,
      detail: health.isSuccess
        ? `${health.data.name} ${health.data.version}`
        : health.isError
          ? String((health.error as Error).message)
          : 'checking…',
    },
    {
      label: 'Functional specification',
      ok: true,
      detail: 'docs/00_README.md — Personal Life OS v3.1 draft',
    },
    {
      label: 'Implementation stage',
      ok: true,
      detail: 'Stage 0 — scaffolding, no domain features yet',
    },
  ]

  return (
    <main className="boot">
      <h1>improv-app</h1>
      <p className="boot__sub">
        Personal Life OS — online-only React + TypeScript + Vite PWA backed by Supabase.
      </p>

      <ul className="boot__checks">
        {checks.map((c) => (
          <li key={c.label} className={c.ok ? 'ok' : 'bad'}>
            <span className="boot__mark" aria-hidden>
              {c.ok ? '✓' : '✕'}
            </span>
            <span>
              <strong>{c.label}</strong>
              <br />
              <code>{c.detail}</code>
            </span>
          </li>
        ))}
      </ul>

      {health.isError && (
        <p className="boot__warn">
          Network/auth is not reachable right now. Per docs/13 (X-07) the app must report
          “not saved” rather than assume success — nothing has been written.
        </p>
      )}

      <p className="boot__hint">
        Next: read <code>AGENT_MAP.md</code> (where to look for what) → then{' '}
        <code>docs/17_BUILD_ORDER_AND_DECISIONS.md</code> for the stage gates.
      </p>
    </main>
  )
}

export default App
