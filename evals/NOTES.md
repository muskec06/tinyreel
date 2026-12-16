## Runs

- **v1** (no suffix): ai/SYSTEM_PROMPT.md as of phase 2 (`evals/system-prompts/v1.md`, sha256 d0f643e17a57).
- **v2** (`@v2`): adds "a voice line lasts about 0.4 s per word" (`evals/system-prompts/v2.md`, 95e4e70ce996).
- Both are scored with today's compiler, which since phase-3/01 also accepts `fade id 1s 0` and `scale id 0s..1s 1.2`
  (one time = instant, one value = from 1 to it): models wrote these forms often.
- Empty answers (thinking used all its tokens) count as failures: v1 3, v2 7 (DeepSeek and Qwen, 8,000 tokens).
- **v3** (`@v3`, phase-4/01): the four models that missed answers, same prompt as today's ai/SYSTEM_PROMPT.md (hash in usage.json),
  `--max-tokens 16000` so thinking models finish. Since phase-4/01 the compiler also accepts `color id 1s #b` (from the shape's
  own fill), `sfx click 1s` (swapped) and `say 1s en="…"`.

### Long videos in parts (phase-5/01)
Three 30–45 s briefs (evals/prompts-long.jsonl), two cheap models, $0.12. Gemini 3.8 Flash wrote `reel … auto` with 3–4 parts in all three and all three compile clean (one after accepting `rect … 520,220` and `circle … r=8`, which the compiler now reads). Qwen 3.8 Flash: one of three; one answer ran out of its 16,000 tokens while thinking, one wrote `ellipse … 34x17` (ambiguous, still an error).

### v4 prompt check (phase-5/03)
The prompt gained `part`, `chart` and `sub=words` and was trimmed to stay under 1,300 tokens (the `clip` row went). Qwen 3.8 Flash, same settings as v3: 19 of 20 compile, 18 clean ($0.06). The one miss ran out of its 16,000 tokens while thinking; the warning is a voice overlap. v3 was 20/20.
