# Phase 4 handoffs (older)

### phase-4/01-weak-model-errors — done (36fd6a0)
- What exists: one-color `color`, swapped sound args, `say t en="…"`; eval `--max-tokens`; v3 run of DeepSeek/Gemini Flash/Llama/Qwen ($0.44)
- Numbers: those four 69 → 73 of 80 valid (Qwen 3.8 Flash 15 → 20); v1 answers re-scored 152 → 154 of 160; all evals $3.74
- Decision: D-023 · Open: Llama 4 Maverick still 16/20 (duplicate ids, bad ids)

### phase-4/03-playground-3d-and-langs — done (1b5eb5c)
- What exists: `langsOf`/`syncLangs` + #lang select (hidden unless langs=), per-language voice caches from docs/gallery/<n>.<lang>.svg, shot loader for examples/, help lists icon image shot drums
- Verified with Playwright: greeting en/tr/de switches (Merhaba shown), atom-3d plays its shot, no page errors
