# AGENTS.md — instructions for AI coding agents

**Start here.** This file is the standard entry point (read automatically by Codex,
OpenCode, Cursor, Copilot, Aider, Droid, Trae and others). It routes you to the one
file you actually need so you don't have to explore the repo first.

---

## What this repo is

`improv-app` — **Personal Life OS**: a single-owner, online-only React + TypeScript +
Vite PWA on Supabase that records real time against life commitments and reports
**known / unknown / conflicting** time separately.

Current state: **Stage 0.** The specification in `docs/` is complete and approved; the
scaffold builds and lint passes; **no domain features are implemented yet.** There is
no `src/features/`, no tests, no CI. Don't assume otherwise.

## Read this, then stop reading

| Order | File | Why |
|---|---|---|
| 1 | **`AGENT_MAP.md`** | The navigation index: task → file → section, ID glossary, hard invariants, stage gates. Read this fully once. |
| 2 | Only the `docs/` file §4 of the map points you to | The actual contract you are implementing |
| 3 | `graphify-out/GRAPH_REPORT.md` | God nodes + surprising connections before any bulk read |

Do **not** skim all 18 spec files. Use `AGENT_MAP.md` §4 to jump to one section.

## Ground rules

1. `docs/` is normative — code that contradicts it is a bug in the code.
2. Never invent data: no seeded time logs, targets, syllabi, exam dates or sample
   activity presented as real.
3. Don't build ahead of the stage gate in `AGENT_MAP.md` §7.
4. Precedence: `docs/02` data contracts · `docs/07`–`08` time semantics ·
   `docs/13` server persistence · `docs/17` overrides.
5. Secrets: only `VITE_*` reaches the browser. `SUPABASE_SECRET_KEY` is never imported
   from `src/`, logged or committed.
6. Every change cites the `docs/` section it implements and carries a test from
   `docs/16` (an `AT` ID).

## graphify

This project has a graphify knowledge graph at `graphify-out/`.

Rules:
- Before answering architecture or codebase questions, read graphify-out/GRAPH_REPORT.md for god nodes and community structure
- If graphify-out/wiki/index.md exists, navigate it instead of reading raw files
- For cross-module "how does X relate to Y" questions, prefer `graphify query "<question>"`, `graphify path "<A>" "<B>"`, or `graphify explain "<concept>"` over grep — these traverse the graph's EXTRACTED + INFERRED edges instead of scanning files
- After modifying code files in this session, run `graphify update .` to keep the graph current (AST-only, no API cost)

npm wrappers for the same thing:

```bash
npm run graph:query -- "<question>"        # BFS traversal
npm run graph:query -- "<question>" -- --dfs --budget 800
npm run graph:path    -- "WorkSession" "CommandReceipt"
npm run graph:explain -- "SessionCorrection"
npm run graph:update                       # incremental, code-only, no LLM
```

Full rebuilds are agent-driven (semantic extraction needs an LLM): run the `graphify`
skill / `/graphify .`. If `graphify-out/graph.json` is missing, rebuild it before
falling back to bulk file reads.

**Trust `EXTRACTED` edges as spec-backed. Treat `INFERRED` as a hint and verify against
`docs/` before acting on it.**
