# Phase 5 history

### phase-5/01-parts — done (2993858)
- What exists: `part 8s name` + `reel … auto` in src/parse.js (times shifted, part shapes get show/hide), warnings name the part; examples/passwords.reel (36 s, 4 parts); eval `--set long` (evals/prompts-long.jsonl)
- Also: `rect … 40,20` and `circle … r=8` now compile (D-023 style). Prompt 1,298 tokens; old gallery SVGs byte-identical
- Eval: Gemini 3.8 Flash 3/3 clean with parts, Qwen 3.8 Flash 1/3 ($0.12; total spend $3.86)
- Decision: D-025 · Open: long subtitles overflow the frame → noted in phase-5/03

### phase-5/02-chart — done (5c3667f)
- What exists: `chart id x,y WxH bars|line 1,2,3 labels= values=` expands in src/parse.js into plain shapes `id-1…`, `id-l1…`, `id-v1…`, `id-axis`; `scale` grows a bar from its base by default
- data-story rewritten: 651 → 407 tokens; bench total 4.2× (now with passwords); prompt 1,299 tokens (trimmed clip row, wording)
- Decision: D-026 · Open: prompt trimmed twice without a new eval run; one cheap run is worth doing in 03
