# Phase-131 handoffs

### phase-131/01-stacked-bars — done (d79f9f8)
- What exists: `chart … bars 3/1,2/2 fill=#a,#b` stacks parts on one scale (ids `id-1`, `id-1b`…, each part's foot on the one below; total shown) (D-116); parse test; LANGUAGE.md paragraph and still `chart-stack`.
- compound-interest rewritten with one chart line: 1,018 → 810 tokens (bench 935 → 778), parts now grow layer by layer as the voice names them; old charts byte-identical, stills 25 match.
- Not in the guide (it is at 1,298 tokens); models learn it from LANGUAGE.md only. Bench total 11,361 vs 67,501 (5.9×).
- Next step will use: phase-131/02 gate (0.132.0).

### phase-131/02-phase131-gate — done (a1fec26)
- What exists: report docs/reports/2026-12-18-phase-131.md, 0.132.0, phase-132 step files (a moon-phases science explainer; gate).
- Next step will use: `spin … origin=`, `path`, `fade`/`show`/`hide` in docs/LANGUAGE.md; examples/pythagoras.reel as a model; Piper voices; tools/stills-check.mjs. Left: none.
