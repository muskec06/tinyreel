// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
// Replays the saved builds of agent runs (evals/agent-v6*, which keep what each build holds)
// through the MCP drop note (`dropped()` in bin/tinyreel-mcp.js): where it would fire, and
// whether the scene grew back afterwards (note not needed) or the run ended small (needed).
// No model calls. Usage: node tools/note-replay.mjs [--json]
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { dropped } from '../bin/tinyreel-mcp.js';

/** One run's builds → the builds where the note fires and how the run ends after them. */
export function replay(holds) {
  const fires = [];
  for (let i = 1; i < holds.length; i++) if (holds[i - 1] && holds[i] && dropped(holds[i - 1], holds[i], 'x')) fires.push(i);
  const most = Math.max(0, ...holds.filter(Boolean).map((h) => h.shapes)), last = holds.filter(Boolean).at(-1);
  const endedSmall = !!last && last.shapes < most * (2 / 3);
  return { fires, endedSmall, grewBack: fires.length > 0 && !endedSmall };
}

export function runs(dirs = readdirSync('evals').filter((d) => /^agent-v6/.test(d)).map((d) => join('evals', d))) {
  const out = [];
  for (const d of dirs) {
    if (!existsSync(d)) continue;
    for (const f of readdirSync(d).filter((f) => f.endsWith('.json') && !f.endsWith('.judge.json'))) {
      const r = JSON.parse(readFileSync(join(d, f), 'utf8'));
      if (!Array.isArray(r.holds) || !r.holds.length) continue;
      out.push({ dir: d, model: r.model, brief: r.brief, holds: r.holds, ...replay(r.holds) });
    }
  }
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const all = runs();
  if (process.argv.includes('--json')) { console.log(JSON.stringify(all, null, 1)); process.exit(0); }
  const fired = all.filter((r) => r.fires.length);
  for (const r of fired) console.log(`${r.dir} ${r.model} ${r.brief}: ${r.holds.map((h) => h.shapes).join(' → ')} shapes; note at build ${r.fires.map((i) => i + 1).join(', ')}; ${r.endedSmall ? 'ended small' : 'grew back'}`);
  const small = all.filter((r) => r.endedSmall);
  console.log(`runs ${all.length} · note fires in ${fired.length} · grew back after it ${fired.filter((r) => r.grewBack).length} · ended small ${small.length} (missed by the note: ${small.filter((r) => !r.fires.length).length})`);
}
