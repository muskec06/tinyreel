# Phase 3 handoffs (older)

### phase-3/01-prompt-timing — done (7e2c397)
- What exists: prompt line "about 0.4 s per word" (1,287 tokens), lenient `fade`/`scale` (one value / one time), `eval.mjs --tag`, prompt hash in usage.json, evals/system-prompts/v1.md v2.md, evals/NOTES.md
- Numbers: warnings 77 → 41; Claude 5.5 x3 + GPT-6.2 Sol clean 63 → 73 of 80; compile 152 → 147 of 160 (7 empty answers from thinking models at 8,000 tokens); spent $3.30 in all
- Decision: D-019
- Open: Llama/Qwen still write `color id 1s #b` (one color) and duplicate ids; max_tokens could rise for thinking models
