# Phase-142 handoffs

### phase-142/01-steps — done (048cc0a)
- What exists: `steps=n [every=T]` on move/spin: n changes that add up, cycle k at t0 + k·T (T ≥ span, default the span), holds between and after; stepKf in src/compile.js; scale/fade, every= alone, every < span and mixing with repeat=/swing= are errors naming the line. Test; LANGUAGE `### repeat` + `steps` still. D-123.
- pendulum-clock: `spin sec 13.3s..13.45s 6 steps=7 every=1s` ticks with the pendulum (was a sweep); 1,023 tokens. Other scenes byte-identical; stills 29 match. Bench 15,347 vs 94,880 (6.2×).
- Next step will use: phase-142/02 gate (0.143.0). Open: repeat/swing/steps are not in the guide (1,299 tokens); an eval could show whether models find them from LANGUAGE.md. Left: none.

### phase-142/02-phase142-gate — done (3640236)
- What exists: report docs/reports/2026-12-19-phase-142.md, 0.143.0, phase-143 step files (repeats in the guide, measured; gate).
- Next step will use: ai/SYSTEM_PROMPT.md, tools/eval.mjs --live (tag v19, cap $4), D-119's keep rule (≥ 68/80). Left: none.
