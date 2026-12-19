# Phase-147 handoffs

### phase-147/01-stops — done (26492d2)
- What exists: `follow … to=40% [from=]` and follow chains (D-127): followKf takes legs [{m, road, ease}], pre-grouped in compileOnce (m._chain / m._skip); holds between legs, from= defaults to the last stop on the same path; errors for overlap, to= range, repeat=/swing= in a chain. Lone follows byte-identical. Test; LANGUAGE `### follow` paragraph. Bench counts 2 offset-distance rows a leg.
- delivery-route: four legs, stops at bakery, school, library for each voice; 19.5 s, 735 → 814 tokens; bench 787 vs 4,610 (5.9×). Total 16,991 vs 108,892 (6.4×). Stills 31 (delivery poster updated).
- Next step will use: phase-147/02 gate (0.148.0). Open: follow is not in the guide. Left: none.

### phase-147/02-phase147-gate — done (b545a8f)
- What exists: report docs/reports/2026-12-19-phase-147.md, 0.148.0, phase-148 step files (follow in the guide, measured; gate).
- Next step will use: ai/SYSTEM_PROMPT.md, evals/prompts-turns.jsonl, tools/eval.mjs --live (v20, v19b), D-124's rule. Left: none.
