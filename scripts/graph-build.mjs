#!/usr/bin/env node
/**
 * Full graphify rebuild is agent-driven: the semantic extraction step needs an LLM,
 * so there is no pure-CLI `graphify build`. This script tells you how to run it and
 * reports the current state of graphify-out/.
 */
import { existsSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'graphify-out')
const graph = join(out, 'graph.json')

const msg = []
msg.push('graphify — full rebuild is agent-driven')
msg.push('')
msg.push('  Ask your agent:  run the `graphify` skill on this repo  (or: /graphify .)')
msg.push('  Incremental (code only, no LLM):   npm run graph:update')
msg.push('  Recluster existing graph:          npm run graph:recluster')
msg.push('')

if (existsSync(graph)) {
  const kb = (statSync(graph).size / 1024).toFixed(1)
  msg.push(`  graphify-out/graph.json present (${kb} KB)`)
  msg.push('  Ask a question without re-reading docs:  npm run graph:query -- "your question"')
} else {
  msg.push('  graphify-out/graph.json MISSING — run the graphify skill first,')
  msg.push('  then fall back to AGENT_MAP.md section 4 for file pointers.')
}

console.log(msg.join('\n'))
