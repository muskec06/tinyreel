## Runs

- **v1** (no suffix): ai/SYSTEM_PROMPT.md as of phase 2 (`evals/system-prompts/v1.md`, sha256 d0f643e17a57).
- **v2** (`@v2`): adds "a voice line lasts about 0.4 s per word" (`evals/system-prompts/v2.md`, 95e4e70ce996).
- Both are scored with today's compiler, which since phase-3/01 also accepts `fade id 1s 0` and `scale id 0s..1s 1.2`
  (one time = instant, one value = from 1 to it): models wrote these forms often.
- Empty answers (thinking used all 8,000 tokens) count as failures: v1 3, v2 7 (DeepSeek and Qwen).
