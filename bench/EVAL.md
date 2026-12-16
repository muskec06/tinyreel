# Model eval

20 briefs in evals/prompts.jsonl; answers in evals/responses/<model>/. Valid = compiles; clean = no warnings (voice lengths estimated at 0.36 s a word, no voice engine). Tokenizer: o200k_base. Live answers: OpenRouter, temperature 0, ai/SYSTEM_PROMPT.md as the system message, one pass.
Regenerate with `node tools/eval.mjs --write`.

| model | answered | valid | clean (no warnings) | mean .reel tokens | warnings per answer | cost of the answers |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic--claude-haiku-5.5 | 20/20 | 20 | 16 | 371 | 0.35 | $0.021 |
| anthropic--claude-haiku-5.5@v2 | 20/20 | 20 | 19 | 359 | 0.05 | $0.023 |
| anthropic--claude-haiku-5.5@v5 | 20/20 | 20 | 19 | 300 | 0.05 | $0.021 |
| anthropic--claude-opus-5.5 | 20/20 | 20 | 14 | 699 | 0.5 | $0.758 |
| anthropic--claude-opus-5.5@v2 | 20/20 | 20 | 19 | 694 | 0.05 | $0.759 |
| anthropic--claude-sonnet-5.5 | 20/20 | 20 | 17 | 530 | 0.3 | $0.366 |
| anthropic--claude-sonnet-5.5@v2 | 20/20 | 20 | 19 | 543 | 0.1 | $0.383 |
| deepseek--deepseek-v4.1-flash | 20/20 | 19 | 14 | 506 | 0.45 | $0.035 |
| deepseek--deepseek-v4.1-flash@v2 | 20/20 | 17 | 17 | 398 | 0 | $0.034 |
| deepseek--deepseek-v4.1-flash@v3 | 20/20 | 18 | 18 | 504 | 0 | $0.045 |
| google--gemini-3.8-flash | 20/20 | 20 | 14 | 629 | 0.65 | $0.336 |
| google--gemini-3.8-flash@v2 | 20/20 | 20 | 13 | 690 | 0.5 | $0.286 |
| google--gemini-3.8-flash@v3 | 20/20 | 20 | 14 | 678 | 0.4 | $0.319 |
| google--gemini-3.8-flash@v5 | 20/20 | 19 | 13 | 709 | 0.55 | $0.285 |
| meta-llama--llama-4-maverick | 20/20 | 18 | 14 | 220 | 0.45 | $0.010 |
| meta-llama--llama-4-maverick@v2 | 20/20 | 17 | 12 | 209 | 0.95 | $0.009 |
| meta-llama--llama-4-maverick@v3 | 20/20 | 16 | 10 | 260 | 0.75 | $0.011 |
| openai--gpt-6.2-sol | 20/20 | 20 | 17 | 387 | 0.2 | $0.086 |
| openai--gpt-6.2-sol@v2 | 20/20 | 20 | 18 | 416 | 0.15 | $0.094 |
| openai--gpt-6.2-sol@v5 | 20/20 | 20 | 18 | 370 | 0.15 | $0.086 |
| qwen--qwen3.8-flash | 20/20 | 18 | 14 | 310 | 0.2 | $0.045 |
| qwen--qwen3.8-flash@v2 | 20/20 | 15 | 14 | 227 | 0.05 | $0.052 |
| qwen--qwen3.8-flash@v3 | 20/20 | 20 | 19 | 494 | 0.05 | $0.062 |
| qwen--qwen3.8-flash@v4 | 20/20 | 19 | 17 | 346 | 0.2 | $0.063 |
| qwen--qwen3.8-flash@v5 | 19/20 | 18 | 16 | 314 | 0.16 | $0.065 |

## Long videos in parts

6 briefs of 30–60 s in evals/prompts-long.jsonl (`--set long`), answers in evals/responses-long/.

| model | answered | valid | clean (no warnings) | mean .reel tokens | warnings per answer | cost of the answers |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic--claude-haiku-5.5 | 6/6 | 6 | 6 | 921 | 0 | $0.013 |
| anthropic--claude-opus-5.5 | 6/6 | 6 | 6 | 2039 | 0 | $0.529 |
| anthropic--claude-sonnet-5.5 | 6/6 | 6 | 6 | 2078 | 0 | $0.443 |
| google--gemini-3.8-flash | 6/6 | 6 | 5 | 2368 | 0.5 | $0.175 |
| openai--gpt-6.2-sol | 6/6 | 6 | 6 | 1693 | 0 | $0.114 |
| qwen--qwen3.8-flash | 6/6 | 1 | 1 | 308 | 0 | $0.044 |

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

### Long videos, wider (phase-6/04)
Six briefs of 30–50 s (bar and line chart, sing-along, five-part git tutorial added), six models, $1.20. Claude Haiku/Sonnet/Opus 5.5, GPT-6.2 Sol and Gemini 3.8 Flash: 30 of 30 compile, 27 clean (three voice overlaps of 0.1–2 s). All 30 use `part` and 26 add `in=` transitions; 21 use `sub=words`; 4 of the 5 chart briefs use `chart`. Sonnet reused `title` in every part, which is now allowed: an id from an earlier part may name a new shape in a later part. Qwen 3.8 Flash: 1 of 6; four answers ran out of their 16,000 tokens while thinking.

### Small voice overlaps fixed by the compiler (phase-7/01)
A voice that starts at most 0.5 s before the previous one ends is now moved to 0.15 s after it, with a note instead of a warning. Re-scoring every saved answer (no new spend): clean answers 360 → 367, and warnings per answer drop for most models (Opus 5.5 0.75 → 0.5, GPT-6.2 Sol 0.35 → 0.2). Long videos, five strong models: 27 → 29 clean of 30.

### v5 (phase-8/03)
Today's prompt (stagger row, `chart`, `part`, `sub=words`), four models on the 20 short briefs, `--max-tokens 16000`, $0.46. Mean .reel tokens against each model's latest earlier run: Claude Haiku 5.5 359 → 300 (clean 19 → 20), GPT-6.2 Sol 416 → 370 (18 → 18), Qwen 3.8 Flash 346 → 314 (18 → 16; one answer ran out of thinking tokens), Gemini 3.8 Flash 678 → 709 (15 → 13; voice overlaps 2 → 4, inside its v1–v3 range of 2–5, and one `circle … 24` read as a size error). Mean of the four: 450 → 423 tokens (−6 %). Six answers use `stagger=` (Qwen 3, Gemini 2, Haiku 1); one uses `chart`. Short briefs rarely need parts, so none use them.

### Re-scored with the frame checks (phase-10/03)
No new answers. Two checks came from the judge's findings (phase-9/03). Text past an edge: 23 of 523 compiling answers had it (99 texts, mostly titles at x = 24–92 left centred); every one fits when anchored at that side, so the compiler now does that with a note, and none is left as a warning. Empty poster frame: 10 answers (Qwen 7, Gemini 2, Haiku 1) and one agent run with no shapes; these are new warnings. Short briefs: clean 404 → 395 of 474 valid; long briefs: 30 → 30. tools/warning-counts.mjs counts each kind.


## First problem per answer

- anthropic--claude-haiku-5.5/request: line 51: voice starts at 4.20s while line 50 speaks until 5.11s; move it to 5.3s or later
- anthropic--claude-haiku-5.5/code: line 15: voice ends at 12.26s, after the reel (8s)
- anthropic--claude-haiku-5.5/steps: line 37: voice starts at 2.40s while line 36 speaks until 3.26s; move it to 3.5s or later
- anthropic--claude-haiku-5.5/compare: line 38: voice starts at 6.40s while line 37 speaks until 8.66s; move it to 8.9s or later
- anthropic--claude-haiku-5.5@v2/ohm: line 45: voice ends at 9.19s, after the reel (9s)
- anthropic--claude-haiku-5.5@v5/countdown: line 1: nothing is visible at the poster frame (3.6s): every shape is faded, hidden or scaled to 0 then; set poster= to a moment with something on screen
- anthropic--claude-opus-5.5/ohm: line 119: voice starts at 10.40s while line 118 speaks until 11.22s; move it to 11.4s or later
- anthropic--claude-opus-5.5/login: line 64: voice starts at 3.60s while line 59 speaks until 4.65s; move it to 4.8s or later
- anthropic--claude-opus-5.5/request: line 81: voice starts at 5.00s while line 56 speaks until 5.73s; move it to 5.9s or later
- anthropic--claude-opus-5.5/code: line 40: voice ends at 12.61s, after the reel (12s)
- anthropic--claude-opus-5.5/compare: line 52: voice starts at 3.70s while line 40 speaks until 5.12s; move it to 5.3s or later
- anthropic--claude-opus-5.5/timeline: line 50: voice starts at 3.60s while line 49 speaks until 4.38s; move it to 4.6s or later
- anthropic--claude-opus-5.5@v2/timeline: line 54: voice starts at 4.70s while line 45 speaks until 5.36s; move it to 5.6s or later
- anthropic--claude-sonnet-5.5/bars: line 49: voice starts at 2.40s while line 48 speaks until 3.06s; move it to 3.3s or later
- anthropic--claude-sonnet-5.5/request: line 57: voice starts at 3.60s while line 56 speaks until 4.59s; move it to 4.8s or later
- anthropic--claude-sonnet-5.5/compare: line 39: voice starts at 5.20s while line 38 speaks until 6.10s; move it to 6.3s or later
- anthropic--claude-sonnet-5.5@v2/login: line 28: a second color on "btn" overrides line 27 for the whole timeline; use one color per object and property (or pulse/show/hide)
- deepseek--deepseek-v4.1-flash/ohm: no reel line in the answer
- deepseek--deepseek-v4.1-flash/request: line 55: voice starts at 3.60s while line 54 speaks until 4.65s; move it to 4.8s or later
- deepseek--deepseek-v4.1-flash/code: line 24: voice ends at 8.24s, after the reel (8s)
- deepseek--deepseek-v4.1-flash/steps: line 55: voice starts at 1.80s while line 54 speaks until 3.06s; move it to 3.3s or later
- deepseek--deepseek-v4.1-flash/compare: line 42: voice starts at 4.60s while line 41 speaks until 5.47s; move it to 5.7s or later
- deepseek--deepseek-v4.1-flash/timeline: line 52: voice starts at 2.20s while line 51 speaks until 3.10s; move it to 3.3s or later
- deepseek--deepseek-v4.1-flash@v2/traffic: no reel line in the answer
- deepseek--deepseek-v4.1-flash@v2/ohm: no reel line in the answer
- deepseek--deepseek-v4.1-flash@v2/request: no reel line in the answer
- deepseek--deepseek-v4.1-flash@v3/bars: no reel line in the answer
- deepseek--deepseek-v4.1-flash@v3/ohm: no reel line in the answer
- google--gemini-3.8-flash/countdown: line 8: a second color on "spinring" overrides line 7 for the whole timeline; use one color per object and property (or pulse/show/hide)
- google--gemini-3.8-flash/pie-less: line 40: voice ends at 7.83s, after the reel (7.2s)
- google--gemini-3.8-flash/request: line 44: a second color on "card_db" overrides line 43 for the whole timeline; use one color per object and property (or pulse/show/hide)
- google--gemini-3.8-flash/steps: line 43: voice starts at 5.00s while line 30 speaks until 5.67s; move it to 5.9s or later
- google--gemini-3.8-flash/jingle: line 1: nothing is visible at the poster frame (2s): every shape is faded, hidden or scaled to 0 then; set poster= to a moment with something on screen
- google--gemini-3.8-flash/timeline: line 48: voice starts at 3.30s while line 34 speaks until 5.56s; move it to 5.8s or later
- google--gemini-3.8-flash@v2/bars: line 72: voice ends at 7.99s, after the reel (7.5s)
- google--gemini-3.8-flash@v2/ohm: line 93: voice ends at 9.48s, after the reel (9s)
- google--gemini-3.8-flash@v2/login: line 41: a second color on "btn" overrides line 40 for the whole timeline; use one color per object and property (or pulse/show/hide)
- google--gemini-3.8-flash@v2/request: line 94: voice starts at 2.60s while line 90 speaks until 3.58s; move it to 3.8s or later
- google--gemini-3.8-flash@v2/steps: line 45: voice ends at 7.56s, after the reel (7.5s)
- google--gemini-3.8-flash@v2/compare: line 61: voice starts at 2.20s while line 60 speaks until 3.06s; move it to 3.3s or later
- google--gemini-3.8-flash@v2/timeline: line 71: voice starts at 2.50s while line 70 speaks until 3.52s; move it to 3.7s or later
- google--gemini-3.8-flash@v3/countdown: line 32: a second color on "ring" overrides line 24 for the whole timeline; use one color per object and property (or pulse/show/hide)
- google--gemini-3.8-flash@v3/login: line 60: voice starts at 3.00s while line 59 speaks until 3.58s; move it to 3.8s or later
- google--gemini-3.8-flash@v3/code: line 30: voice ends at 8.46s, after the reel (8s)
- google--gemini-3.8-flash@v3/steps: line 43: voice starts at 5.40s while line 38 speaks until 6.03s; move it to 6.2s or later
- google--gemini-3.8-flash@v3/jingle: line 1: nothing is visible at the poster frame (2s): every shape is faded, hidden or scaled to 0 then; set poster= to a moment with something on screen
- google--gemini-3.8-flash@v3/compare: line 53: voice ends at 9.27s, after the reel (8s)
- google--gemini-3.8-flash@v5/countdown: line 28: a second color on "ring" overrides line 18 for the whole timeline; use one color per object and property (or pulse/show/hide)
- google--gemini-3.8-flash@v5/ohm: line 86: voice starts at 10.50s while line 85 speaks until 11.30s; move it to 11.5s or later
- google--gemini-3.8-flash@v5/request: line 74: voice starts at 2.80s while line 73 speaks until 3.78s; move it to 4.0s or later
- google--gemini-3.8-flash@v5/code: line 38: voice ends at 8.06s, after the reel (8s)
- google--gemini-3.8-flash@v5/jingle: line 4: expected a WxH size, got "24"
- google--gemini-3.8-flash@v5/compare: line 64: voice starts at 4.80s while line 62 speaks until 6.14s; move it to 6.3s or later
- google--gemini-3.8-flash@v5/timeline: line 60: voice starts at 2.50s while line 57 speaks until 3.52s; move it to 3.7s or later
- meta-llama--llama-4-maverick/countdown: line 6: duplicate id "num"
- meta-llama--llama-4-maverick/bars: line 26: voice starts at 2.60s while line 25 speaks until 4.76s; move it to 5.0s or later
- meta-llama--llama-4-maverick/ohm: line 5: bad id "bat+"
- meta-llama--llama-4-maverick/request: line 23: voice starts at 2.20s while line 16 speaks until 2.80s; move it to 3.0s or later
- meta-llama--llama-4-maverick/code: line 4: voice ends at 7.62s, after the reel (6s)
- meta-llama--llama-4-maverick/compare: line 11: voice ends at 6.54s, after the reel (6s)
- meta-llama--llama-4-maverick@v2/countdown: line 4: duplicate id "count"
- meta-llama--llama-4-maverick@v2/bars: line 20: voice starts at 1.60s while line 19 speaks until 3.68s; move it to 3.9s or later
- meta-llama--llama-4-maverick@v2/ohm: line 51: voice starts at 2.50s while line 50 speaks until 4.02s; move it to 4.2s or later
- meta-llama--llama-4-maverick@v2/request: line 21: voice starts at 2.00s while line 17 speaks until 3.10s; move it to 3.3s or later
- meta-llama--llama-4-maverick@v2/code: line 4: "c" is already typed by line 3
- meta-llama--llama-4-maverick@v2/steps: line 25: voice starts at 1.30s while line 24 speaks until 3.32s; move it to 3.5s or later
- meta-llama--llama-4-maverick@v2/compare: line 3: duplicate id "a"
- meta-llama--llama-4-maverick@v2/timeline: line 17: voice starts at 1.80s while line 12 speaks until 2.40s; move it to 2.6s or later
- meta-llama--llama-4-maverick@v3/countdown: line 5: duplicate id "count"
- meta-llama--llama-4-maverick@v3/bars: line 17: voice starts at 2.00s while line 15 speaks until 2.74s; move it to 2.9s or later
- meta-llama--llama-4-maverick@v3/ohm: line 87: voice starts at 2.00s while line 86 speaks until 4.50s; move it to 4.7s or later
- meta-llama--llama-4-maverick@v3/request: line 41: voice starts at 2.10s while line 40 speaks until 2.70s; move it to 2.9s or later
- meta-llama--llama-4-maverick@v3/code: line 4: "c" is already typed by line 3
- meta-llama--llama-4-maverick@v3/steps: line 29: voice starts at 3.80s while line 28 speaks until 4.99s; move it to 5.2s or later
- meta-llama--llama-4-maverick@v3/bilingual: line 4: unknown command "Merhaba"
- meta-llama--llama-4-maverick@v3/compare: line 12: voice starts at 2.50s while line 11 speaks until 3.10s; move it to 3.3s or later
- meta-llama--llama-4-maverick@v3/timeline: line 13: voice starts at 1.60s while line 10 speaks until 2.14s; move it to 2.3s or later
- meta-llama--llama-4-maverick@v3/outro: line 2: bad number ""
- openai--gpt-6.2-sol/ohm: line 42: voice starts at 6.80s while line 41 speaks until 7.89s; move it to 8.1s or later
- openai--gpt-6.2-sol/request: line 44: voice starts at 4.20s while line 43 speaks until 4.75s; move it to 5.0s or later
- openai--gpt-6.2-sol/code: line 13: voice ends at 8.62s, after the reel (8s)
- openai--gpt-6.2-sol@v2/request: line 33: voice starts at 4.40s while line 32 speaks until 5.11s; move it to 5.3s or later
- openai--gpt-6.2-sol@v2/compare: line 27: voice starts at 4.50s while line 25 speaks until 5.10s; move it to 5.3s or later
- openai--gpt-6.2-sol@v5/request: line 32: voice starts at 4.15s while line 31 speaks until 4.80s; move it to 5.0s or later
- openai--gpt-6.2-sol@v5/code: line 11: voice ends at 9.24s, after the reel (9s)
- qwen--qwen3.8-flash/hello: line 1: nothing is visible at the poster frame (0s): every shape is faded, hidden or scaled to 0 then; set poster= to a moment with something on screen
- qwen--qwen3.8-flash/countdown: line 1: nothing is visible at the poster frame (2s): every shape is faded, hidden or scaled to 0 then; set poster= to a moment with something on screen
- qwen--qwen3.8-flash/ohm: no reel line in the answer
- qwen--qwen3.8-flash/request: no reel line in the answer
- qwen--qwen3.8-flash/jingle: line 1: nothing is visible at the poster frame (0s): every shape is faded, hidden or scaled to 0 then; set poster= to a moment with something on screen
- qwen--qwen3.8-flash/compare: line 33: voice ends at 8.12s, after the reel (8s)
- qwen--qwen3.8-flash@v2/countdown: line 1: nothing is visible at the poster frame (3s): every shape is faded, hidden or scaled to 0 then; set poster= to a moment with something on screen
- qwen--qwen3.8-flash@v2/bars: line 12: line needs an id and a position
- qwen--qwen3.8-flash@v2/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v2/request: no reel line in the answer
- qwen--qwen3.8-flash@v2/bilingual: no reel line in the answer
- qwen--qwen3.8-flash@v2/error: no reel line in the answer
- qwen--qwen3.8-flash@v3/countdown: line 1: nothing is visible at the poster frame (3.6s): every shape is faded, hidden or scaled to 0 then; set poster= to a moment with something on screen
- qwen--qwen3.8-flash@v4/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v4/request: line 67: voice starts at 2.60s while line 66 speaks until 3.22s; move it to 3.4s or later
- qwen--qwen3.8-flash@v4/jingle: line 1: nothing is visible at the poster frame (3s): every shape is faded, hidden or scaled to 0 then; set poster= to a moment with something on screen
- qwen--qwen3.8-flash@v5/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v5/login: line 31: voice starts at 3.25s while line 28 speaks until 3.77s; move it to 4.0s or later
- qwen--qwen3.8-flash@v5/request: line 40: voice starts at 4.30s while line 39 speaks until 4.95s; move it to 5.1s or later
- long: google--gemini-3.8-flash/sales: line 41: voice starts at 5.80s while line 40 speaks until 8.00s; move it to 8.2s or later (in part "bars", which starts at 0s)
- long: qwen--qwen3.8-flash/photosynthesis: line 7: expected an x,y pair, got "34x17"
- long: qwen--qwen3.8-flash/launch: no reel line in the answer
- long: qwen--qwen3.8-flash/sales: no reel line in the answer
- long: qwen--qwen3.8-flash/lyric: no reel line in the answer
- long: qwen--qwen3.8-flash/tutorial: no reel line in the answer
