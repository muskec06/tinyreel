# Model eval

20 briefs in evals/prompts.jsonl; answers in evals/responses/<model>/. Valid = compiles; clean = no warnings (voice lengths estimated at 0.36 s a word, no voice engine). Tokenizer: o200k_base. Live answers: OpenRouter, temperature 0, ai/SYSTEM_PROMPT.md as the system message, one pass.
Regenerate with `node tools/eval.mjs --write`.

| model | answered | valid | clean (no warnings) | mean .reel tokens | warnings per answer | cost of the answers |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic--claude-haiku-5.5 | 20/20 | 20 | 17 | 371 | 0.2 | $0.021 |
| anthropic--claude-haiku-5.5@v10 | 20/20 | 20 | 18 | 278 | 0.15 | $0.018 |
| anthropic--claude-haiku-5.5@v11 | 20/20 | 20 | 19 | 298 | 0.15 | $0.021 |
| anthropic--claude-haiku-5.5@v12 | 20/20 | 20 | 18 | 287 | 0.25 | $0.021 |
| anthropic--claude-haiku-5.5@v13 | 20/20 | 20 | 19 | 267 | 0.15 | $0.018 |
| anthropic--claude-haiku-5.5@v14 | 20/20 | 19 | 19 | 297 | 0 | $0.019 |
| anthropic--claude-haiku-5.5@v15 | 20/20 | 20 | 20 | 281 | 0 | $0.018 |
| anthropic--claude-haiku-5.5@v16 | 20/20 | 20 | 18 | 272 | 0.2 | $0.016 |
| anthropic--claude-haiku-5.5@v16b | 20/20 | 19 | 18 | 285 | 0.05 | $0.019 |
| anthropic--claude-haiku-5.5@v17 | 20/20 | 20 | 17 | 250 | 0.15 | $0.017 |
| anthropic--claude-haiku-5.5@v18 | 20/20 | 20 | 18 | 276 | 0.1 | $0.017 |
| anthropic--claude-haiku-5.5@v18b | 20/20 | 20 | 18 | 272 | 0.15 | $0.018 |
| anthropic--claude-haiku-5.5@v19 | 20/20 | 20 | 17 | 270 | 0.15 | $0.017 |
| anthropic--claude-haiku-5.5@v2 | 20/20 | 20 | 20 | 359 | 0 | $0.023 |
| anthropic--claude-haiku-5.5@v20 | 20/20 | 19 | 18 | 266 | 0.05 | $0.020 |
| anthropic--claude-haiku-5.5@v5 | 20/20 | 20 | 20 | 300 | 0 | $0.021 |
| anthropic--claude-haiku-5.5@v6 | 20/20 | 20 | 20 | 311 | 0 | $0.020 |
| anthropic--claude-haiku-5.5@v7 | 20/20 | 20 | 19 | 304 | 0.05 | $0.020 |
| anthropic--claude-haiku-5.5@v8 | 20/20 | 19 | 17 | 315 | 0.1 | $0.020 |
| anthropic--claude-haiku-5.5@v9 | 20/20 | 20 | 20 | 313 | 0 | $0.019 |
| anthropic--claude-opus-5.5 | 20/20 | 20 | 17 | 699 | 0.2 | $0.758 |
| anthropic--claude-opus-5.5@v2 | 20/20 | 20 | 19 | 694 | 0.05 | $0.759 |
| anthropic--claude-sonnet-5.5 | 20/20 | 20 | 18 | 530 | 0.25 | $0.366 |
| anthropic--claude-sonnet-5.5@v2 | 20/20 | 20 | 19 | 543 | 0.05 | $0.383 |
| deepseek--deepseek-v4.1-flash | 20/20 | 19 | 14 | 506 | 0.4 | $0.035 |
| deepseek--deepseek-v4.1-flash@v2 | 20/20 | 17 | 16 | 398 | 0.5 | $0.034 |
| deepseek--deepseek-v4.1-flash@v3 | 20/20 | 18 | 18 | 504 | 0 | $0.045 |
| google--gemini-3.8-flash | 20/20 | 20 | 16 | 629 | 0.35 | $0.336 |
| google--gemini-3.8-flash@v10 | 20/20 | 20 | 13 | 670 | 1.05 | $0.273 |
| google--gemini-3.8-flash@v11 | 20/20 | 20 | 15 | 657 | 0.45 | $0.302 |
| google--gemini-3.8-flash@v12 | 20/20 | 20 | 14 | 612 | 0.4 | $0.239 |
| google--gemini-3.8-flash@v13 | 20/20 | 20 | 17 | 629 | 0.4 | $0.255 |
| google--gemini-3.8-flash@v14 | 20/20 | 20 | 17 | 716 | 0.2 | $0.265 |
| google--gemini-3.8-flash@v15 | 20/20 | 20 | 14 | 627 | 0.55 | $0.248 |
| google--gemini-3.8-flash@v16 | 20/20 | 19 | 17 | 632 | 0.2 | $0.261 |
| google--gemini-3.8-flash@v16b | 20/20 | 19 | 15 | 588 | 0.45 | $0.234 |
| google--gemini-3.8-flash@v17 | 20/20 | 19 | 17 | 560 | 0.25 | $0.221 |
| google--gemini-3.8-flash@v18 | 20/20 | 20 | 16 | 621 | 0.2 | $0.256 |
| google--gemini-3.8-flash@v18b | 20/20 | 20 | 14 | 684 | 0.5 | $0.262 |
| google--gemini-3.8-flash@v19 | 20/20 | 19 | 15 | 563 | 0.35 | $0.217 |
| google--gemini-3.8-flash@v2 | 20/20 | 20 | 13 | 690 | 0.4 | $0.286 |
| google--gemini-3.8-flash@v20 | 20/20 | 18 | 17 | 568 | 0.05 | $0.221 |
| google--gemini-3.8-flash@v3 | 20/20 | 20 | 18 | 678 | 0.15 | $0.319 |
| google--gemini-3.8-flash@v5 | 20/20 | 19 | 13 | 709 | 0.35 | $0.285 |
| google--gemini-3.8-flash@v6 | 20/20 | 19 | 15 | 695 | 0.35 | $0.291 |
| google--gemini-3.8-flash@v7 | 20/20 | 19 | 14 | 691 | 0.5 | $0.275 |
| google--gemini-3.8-flash@v8 | 20/20 | 20 | 13 | 673 | 0.55 | $0.270 |
| google--gemini-3.8-flash@v9 | 20/20 | 20 | 17 | 680 | 0.2 | $0.281 |
| meta-llama--llama-4-maverick | 20/20 | 18 | 13 | 220 | 0.4 | $0.010 |
| meta-llama--llama-4-maverick@v2 | 20/20 | 17 | 11 | 209 | 0.8 | $0.009 |
| meta-llama--llama-4-maverick@v3 | 20/20 | 16 | 9 | 260 | 0.75 | $0.011 |
| openai--gpt-6.2-sol | 20/20 | 20 | 17 | 387 | 0.15 | $0.086 |
| openai--gpt-6.2-sol@v10 | 20/20 | 20 | 17 | 340 | 0.25 | $0.078 |
| openai--gpt-6.2-sol@v11 | 20/20 | 20 | 19 | 339 | 0.05 | $0.077 |
| openai--gpt-6.2-sol@v12 | 20/20 | 20 | 18 | 362 | 0.2 | $0.083 |
| openai--gpt-6.2-sol@v13 | 20/20 | 20 | 19 | 319 | 0.05 | $0.073 |
| openai--gpt-6.2-sol@v14 | 20/20 | 20 | 17 | 314 | 0.2 | $0.072 |
| openai--gpt-6.2-sol@v15 | 20/20 | 20 | 18 | 338 | 0.1 | $0.080 |
| openai--gpt-6.2-sol@v16 | 20/20 | 20 | 18 | 330 | 0.1 | $0.073 |
| openai--gpt-6.2-sol@v16b | 20/20 | 20 | 19 | 344 | 0.05 | $0.079 |
| openai--gpt-6.2-sol@v17 | 20/20 | 20 | 18 | 342 | 0.15 | $0.076 |
| openai--gpt-6.2-sol@v18 | 20/20 | 20 | 19 | 323 | 0.05 | $0.075 |
| openai--gpt-6.2-sol@v18b | 20/20 | 20 | 19 | 331 | 0.05 | $0.077 |
| openai--gpt-6.2-sol@v19 | 20/20 | 20 | 18 | 315 | 0.1 | $0.075 |
| openai--gpt-6.2-sol@v2 | 20/20 | 20 | 19 | 416 | 0.05 | $0.094 |
| openai--gpt-6.2-sol@v20 | 20/20 | 20 | 19 | 293 | 0.05 | $0.067 |
| openai--gpt-6.2-sol@v5 | 20/20 | 20 | 17 | 370 | 0.25 | $0.086 |
| openai--gpt-6.2-sol@v6 | 20/20 | 20 | 18 | 383 | 0.15 | $0.087 |
| openai--gpt-6.2-sol@v7 | 20/20 | 20 | 18 | 362 | 0.15 | $0.082 |
| openai--gpt-6.2-sol@v8 | 20/20 | 20 | 18 | 386 | 0.1 | $0.085 |
| openai--gpt-6.2-sol@v9 | 20/20 | 20 | 19 | 423 | 0.05 | $0.095 |
| qwen--qwen3.8-flash | 20/20 | 18 | 17 | 310 | 0.05 | $0.045 |
| qwen--qwen3.8-flash@v10 | 20/20 | 19 | 19 | 306 | 0 | $0.050 |
| qwen--qwen3.8-flash@v11 | 20/20 | 18 | 17 | 312 | 0.05 | $0.059 |
| qwen--qwen3.8-flash@v12 | 20/20 | 19 | 19 | 320 | 0 | $0.059 |
| qwen--qwen3.8-flash@v13 | 20/20 | 18 | 18 | 300 | 0 | $0.063 |
| qwen--qwen3.8-flash@v13b | 20/20 | 18 | 13 | 461 | 0.45 | $0.020 |
| qwen--qwen3.8-flash@v14 | 20/20 | 19 | 19 | 323 | 0 | $0.049 |
| qwen--qwen3.8-flash@v15 | 20/20 | 19 | 17 | 292 | 0.15 | $0.059 |
| qwen--qwen3.8-flash@v16 | 20/20 | 20 | 19 | 415 | 0.1 | $0.060 |
| qwen--qwen3.8-flash@v16b | 20/20 | 18 | 16 | 365 | 0.15 | $0.055 |
| qwen--qwen3.8-flash@v17 | 20/20 | 19 | 18 | 316 | 0.1 | $0.059 |
| qwen--qwen3.8-flash@v18 | 20/20 | 19 | 19 | 402 | 0 | $0.060 |
| qwen--qwen3.8-flash@v18b | 20/20 | 19 | 17 | 341 | 0.2 | $0.057 |
| qwen--qwen3.8-flash@v19 | 20/20 | 19 | 19 | 261 | 0 | $0.059 |
| qwen--qwen3.8-flash@v2 | 20/20 | 15 | 14 | 227 | 0.15 | $0.052 |
| qwen--qwen3.8-flash@v20 | 20/20 | 19 | 18 | 261 | 0.1 | $0.060 |
| qwen--qwen3.8-flash@v3 | 20/20 | 20 | 19 | 494 | 0.05 | $0.062 |
| qwen--qwen3.8-flash@v4 | 20/20 | 19 | 18 | 346 | 0.05 | $0.063 |
| qwen--qwen3.8-flash@v5 | 19/20 | 18 | 17 | 314 | 0.05 | $0.065 |
| qwen--qwen3.8-flash@v6 | 19/20 | 17 | 16 | 314 | 0.16 | $0.061 |
| qwen--qwen3.8-flash@v7 | 20/20 | 19 | 17 | 367 | 0.15 | $0.064 |
| qwen--qwen3.8-flash@v8 | 20/20 | 18 | 18 | 333 | 0 | $0.062 |
| qwen--qwen3.8-flash@v9 | 20/20 | 19 | 17 | 379 | 0.15 | $0.061 |

## Long videos in parts

6 briefs of 30–60 s in evals/prompts-long.jsonl (`--set long`), answers in evals/responses-long/.

| model | answered | valid | clean (no warnings) | mean .reel tokens | warnings per answer | cost of the answers |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic--claude-haiku-5.5 | 6/6 | 6 | 6 | 921 | 0 | $0.013 |
| anthropic--claude-haiku-5.5@v13 | 6/6 | 5 | 5 | 919 | 0 | $0.012 |
| anthropic--claude-haiku-5.5@v20 | 6/6 | 6 | 6 | 879 | 0 | $0.015 |
| anthropic--claude-opus-5.5 | 6/6 | 6 | 5 | 2039 | 0.33 | $0.529 |
| anthropic--claude-sonnet-5.5 | 6/6 | 6 | 4 | 2078 | 0.33 | $0.443 |
| google--gemini-3.8-flash | 6/6 | 6 | 4 | 2368 | 1 | $0.175 |
| google--gemini-3.8-flash@v13 | 6/6 | 3 | 1 | 2000 | 0.67 | $0.170 |
| google--gemini-3.8-flash@v20 | 6/6 | 4 | 2 | 1821 | 0.67 | $0.116 |
| openai--gpt-6.2-sol | 6/6 | 6 | 6 | 1693 | 0 | $0.114 |
| openai--gpt-6.2-sol@v13 | 6/6 | 5 | 5 | 1432 | 0 | $0.095 |
| openai--gpt-6.2-sol@v20 | 6/6 | 5 | 4 | 1304 | 0.17 | $0.088 |
| qwen--qwen3.8-flash | 6/6 | 1 | 1 | 308 | 0 | $0.044 |
| qwen--qwen3.8-flash@v13 | 6/6 | 2 | 2 | 466 | 0 | $0.043 |
| qwen--qwen3.8-flash@v20 | 6/6 | 2 | 2 | 429 | 0 | $0.043 |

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

### v6 (phase-12/04)
Same four models and settings as v5, prompt changed by one line (`color` lines chain), $0.46. Without warnings: v6 72 of 80 (Haiku 20, GPT-6.2 Sol 19, Qwen 17, Gemini 16); v5 re-scored with today's compiler 70. Mean tokens 423 → 426 (noise). What 01–03b changed shows in what models write: in the 76 compiling v6 answers, 6 chain colours on one shape, 13 put several show/hide lines on one id and 5 set `op=0` on a shape they fade in; under the phase-11 compiler the last two kinds stayed hidden when the hide came first. Over all earlier short answers, clean 414 → 420 of 474 from re-scoring alone. Remaining warnings are voice overlaps over 0.5 s (D-043).

### v7 (phase-13/03)
Same four models and settings, prompt with `say +0.3s` in the voice line (and the easing default and "End before the reel." cut), $0.44. Without warnings: 72 of 80 (Haiku 19, GPT-6.2 Sol 19, Qwen 18, Gemini 16); v6 re-scored 71. Mean tokens 426 → 431 (noise). No answer used `say +`: every model timed each voice to the moment its subject appears, as the same line asks first. Answers with a voice overlap: 6 of 78 (v6: 4 of 76); one more late voice than v6 (5 answers in all). One mention in a one-pass prompt does not change how voices are timed; the overlap warning now suggests `say +0.2s`, which is where an agent fixing its scene meets it.

### Shapes that never show (phase-13/01)
A per-shape check (never above 2 % opacity during the reel) found 26 saved answers right after phase 12. 22 were fades written as a sequence (`fade x 0s..2.6s 0..0`, then `fade x 2.7s..3.1s 0..1`, or a fade to 0 then `show`): each fade multiplied, so the first held x at 0. With fade/show/hide on one id as one timeline (D-048) 4 remain: three glows with `op=0.1` times a fade to 0.12 (about 1 %) and one 1-px placeholder. v6 clean 72 → 71 (one of those glows).

### Re-scored with the frame checks (phase-10/03)
No new answers. Two checks came from the judge's findings (phase-9/03). Text past an edge: 23 of 523 compiling answers had it (99 texts, mostly titles at x = 24–92 left centred); every one fits when anchored at that side, so the compiler now does that with a note, and none is left as a warning. Empty poster frame: 10 answers (Qwen 7, Gemini 2, Haiku 1) and one agent run with no shapes; these are new warnings. Short briefs: clean 404 → 395 of 474 valid; long briefs: 30 → 30. tools/warning-counts.mjs counts each kind.

### Late voices lengthen the reel (phase-11/01)
Voices past the end in saved answers (estimated lengths): 49 answers; overshoot ≤ 0.25 s in 15, ≤ 0.5 s in 25, ≤ 1 s in 41, ≤ 1.5 s in 45; the rest 1.6–4.9 s. The compiler now lengthens the reel for up to 1.5 s. Short briefs without warnings: 395 → 409 of 474 valid; long: 30 → 30.

### Voice overlaps by size (phase-11/02)
80 overlaps over 0.5 s in 52 saved answers (estimated lengths): 25 up to 0.75 s, 43 up to 1 s, 61 up to 1.5 s, 19 larger. Read in context, the 0.5–0.8 s cases are mostly voices timed to the picture (one bar per second with a pop on each, a step per card): moving one by 0.6 s would push every later line too and lose the sync, so the compiler keeps the 0.5 s limit and warns above it (D-043).

## v8 (phase-18/01): the prompt after phase 17
Same four models and 20 briefs, temperature 0, 16,000 tokens, $0.44. The prompt gained `trend=` on charts and lost three table words ("SVG path data", "polygon", "small picture").
- 77 of 80 compile, 73 without warnings (v7: 78 and 72). Mean .reel tokens per scene 427 (v7: 431).
- Not compiling: Qwen 3.8 Flash ran out of its 16,000 tokens while thinking twice (no scene, or one cut off mid-line), Claude Haiku 5.5 faded an id it never made ("u"). Gemini's `steps` answer first came back cut off by a provider error (no usage, finish "error"); it was asked again, as with earlier provider failures.
- Warnings: voice overlaps only (5 answers), the kind the compiler names a fix for and agents fix in one rebuild (bench/AGENT.md).
- The trimmed cells: answers using `path` 8 (v7: 10), `poly` 0 (1), `image` 0 (0). Two answers draw a chart, as in v7; neither used `trend=` (neither brief asks for a trend line).
- Every saved scene opens in a browser (tools/svg-check.mjs: 814 of 814).

## v9 (phase-20/02): an icon beside its text in the prompt's example
The covered-text warning (D-053) fired in 7 v8 answers, 6 of them an icon at the left of a centred text. The prompt's
example now has `icon ok 252,175 check` and `text … anchor=start` beside it; to stay under 1,300 tokens (1,298) three
cells lost words ("degrees" on spin, ", once per id" on type, "(each 0.3 s later)" on stagger). Same four models and
20 briefs, $0.46.
- Without warnings: 71 of 80 (v8 66, re-scored with the warning). Claude Haiku 5.5 20 of 20 (17), Gemini 3.8 Flash
  18 (14), GPT-6.2 Sol 16 (17), Qwen 3.8 Flash 17 (18). Compile: 79 (77).
- Answers with a covered text: 5 (7); `anchor=start` in 13 answers (6). The error brief still trips three models (an
  alert icon left of a centred message), and GPT-6.2 Sol's weather and login.
- The two models with one clean answer fewer lost it to a covered text (GPT, weather) and to a thinking run that hit
  16,000 tokens (Qwen, ohm), not to the cut words: no answer misused spin, type or stagger.

## v10 (phase-25/01): `count` in the prompt
The prompt gained a `count id 1s..4s 0..100` row (D-058) and lost three phrases to pay for it (the intro's "It compiles
to one SVG…", "(`2` = `2s`)", "degrees"); 1,297 tokens. Same four models and 20 briefs, $0.43.
- Without warnings: 65 of 80 (v9 71; v6–v8 67, 68, 66). Claude Haiku 5.5 18 (20), Gemini 3.8 Flash 12 (18), GPT-6.2 Sol
  16 (16), Qwen 3.8 Flash 19 (17). Compile: 79 (79).
- Gemini is back at its usual level: 12–14 of 20 in every run from v2 to v8; v9's 18 was its best. Four of its eight
  warnings are a voice that starts while the one before still speaks, a kind every earlier run has. No warning or
  answer touches the cut phrases (bare-number times, spin angles).
- `count` is used in 5 answers: all four progress bars (v9: four stacks of 5 to 11 texts) and one pie chart. The four
  progress answers take 850 tokens (v9: 2,167). The four countdowns still stack "3", "2", "1": each digit pops in on
  its own `scale`, which a counting text does not do.
- Shorter answers overall (mean tokens: Haiku 313 → 278, GPT 423 → 340, Qwen 379 → 306, Gemini 680 → 670).

## v11 (phase-26/02): every next voice as `say +0.3s`
All 115 saved voice overlaps had absolute times (evals/VOICE-NOTES.md). The style line now says "each next: `say +0.3s`"
and the example's voice is two lines, the second `say +0.3s`; "(10 words: 4 s)" went to stay at 1,298 tokens. Same four
models and briefs, $0.46.
- `say +` in 13 answers (v9, v10: 0). Answers with an overlap: 3 (v10 5, v9 3).
- Three answers chained voices 2–3.4 s past a short reel (Claude Haiku ohm, Gemini ohm and request), which D-042's
  1.5 s would have cut; a last voice written `say +…` now lengthens the reel by up to 5 s (D-060).
- Without warnings, with that: 69 of 80 (v10 65, v9 71). Claude Haiku 5.5 19, Gemini 3.8 Flash 15, GPT-6.2 Sol 17,
  Qwen 3.8 Flash 18.
- One Qwen answer crashed the compiler: `pulse db 4.4s..1.0s` (start and length, not start and end). A span that ends
  before it starts is now a parse error that shows the right form.

## v12 (phase-27/02): `count … pop` in the prompt, not kept
28 of 46 saved countdowns pop every digit (evals/COUNTER-NOTES.md), so `count` gained `pop` and the prompt's count row
named it, paid for by the `image` row (used in 0 saved answers); 1,295 tokens. Same four models and briefs, $0.40.
- No countdown used `count` (0 of 4; all four stacked "3", "2", "1" again). `count` in 8 answers (v11: 5): progress,
  pie-less and one bar chart.
- Without warnings: 64 of 80 (v11 69). Claude Haiku 5.5 18, Gemini 3.8 Flash 14, GPT-6.2 Sol 14, Qwen 3.8 Flash 18. The
  warnings are the usual kinds (covered text, never-visible glows, a voice overlap); none involves `count` or images.
- With no uptake and no gain, the prompt went back to v11's text; `pop` stays in the language for agents that read
  docs/LANGUAGE.md. README and docs/MODELS.md stay on v11 (the current prompt).

## v13 (phase-30/01): v11's prompt again
The prompt is v11's text (1,298 tokens); same four models and briefs, $0.41. All saved answers are built with today's
compiler, so v11 now reads 72 of 80 without warnings (69 when it ran: D-062 and D-063 moved icons beside their text).
- Without warnings: 74 of 80. Claude Haiku 5.5 18 (v11 today 19), Gemini 3.8 Flash 19 (16), GPT-6.2 Sol 19 (19),
  Qwen 3.8 Flash 18 (18). Two runs of one prompt differ by 2 in total and by up to 3 for one model: a prompt change
  needs more than that to count.
- `say +` in 11 answers (v11: 13). What is left: 3 voices that start before the one before ends (absolute times), 1 voice
  past the end, and 2 Qwen answers with no reel line (both ran to the 16,000-token cap, as in v11).
- What it gets wrong, by cause (phase-30/02): the 3 overlaps are voices at fixed times one per step (Claude Haiku
  request, Gemini steps, GPT request), each 0.5–1.1 s too early for its words: the D-043 case, timed to motions, so no
  bigger nudge. The 2 Qwen answers are empty: the model spent the 16,000 tokens thinking (v11 lost 2 the same way), a
  model limit, not a language one. The late voice is 1 s past a 12 s reel at a fixed time. No compiler fix is right for
  most of these; the prompt already shows `say +0.3s`, used in 11 answers that never overlap.

## v13b (phase-32/01): Qwen with its thinking capped
In v11 and v13 Qwen 3.8 Flash answered nothing to 2 briefs: it thought until the 16,000-token cap. `--think 6000`
sends OpenRouter `reasoning: {max_tokens: 6000}`; Qwen only, the 20 briefs, v11's prompt, $0.02 (v13: $0.06).
- No empty answer: traffic and ohm now come back (1,561 and 4,321 tokens).
- But valid 18 (v13: 18) and clean 14 (v13: 18): an unknown icon "water", a span written `1..1.25..1`, two voices that
  overlap and two past the end. Less thinking, more slips: the cap trades two empty answers for four worse ones.

## Long videos, v13 (phase-34/01): today's prompt on the six long briefs
Four rerun models, `--set long --tag v13`, $0.32. Against phase 6's run (an older prompt, same briefs), today's
compiler: valid 15 of 24 (phase 6: 19), clean 13 (17). Claude Haiku 5.5 5 / 5 (6 / 6), GPT-6.2 Sol 5 / 5 (6 / 6),
Gemini 3.8 Flash 3 / 1 (6 / 4), Qwen 3.8 Flash 2 / 2 (1 / 1).
- Every answer that came back used parts (all 6 for Haiku, GPT and Gemini); `say +` in 11 of them (none for GPT).
- Qwen thought to the 16,000-token cap and answered nothing in 4 of 6, as in phase 6.
- The 7 other failures are each different and each one line: a shared id used again inside a part (`sun`), icons that
  do not exist (`zap`, `tag`), `circle c 320 115 18` (x,y written as two numbers), `trend=` on a line chart; and two
  warnings, a voice 0.9 s early and two texts at one place. Across all 1,218 saved answers unknown icons are 3 failures
  and a split x,y pair 3: no single cause is big enough for a fix.
- Six briefs a model is a small sample: one slip is a sixth of a score. The drop is real for Gemini (3 errors), not
  a pattern. Phase-34/02: no compiler fix; each cause is 3 or fewer of 1,218 answers.

## Repair (v13, phase-35/01)
`node tools/repair-eval.mjs`: every v13 answer (short and long) that failed or warned went back once to the same
model with its `tinyreel check` messages, $0.18 (bench/REPAIR.md). 11 sent back (5 failed, 6 warned): all 11 now
compile and 9 have no warning. Claude Haiku 3 of 3 clean, GPT-6.2 Sol 2 of 2, Gemini 3.8 Flash 4 of 6: in the tutorial one of two
covered-text warnings is left; in the sales scene the error (`trend=` on a line chart) is gone and a covered text,
which the error had hidden, now shows. The 6 empty Qwen answers
had nothing to send back.

## Covered text, repaired (phase-36/01)
`node tools/repair-eval.mjs --covers 12 --label today`: the 12 newest short answers of the four models whose only
warnings are covered texts (runs v8–v12), sent back once with today's message and today's prompt, $0.055.
- 12 of 12 come back with no warning and still compile. They keep their content: the same shapes in 10, one shape
  fewer in 2 (Gemini code scenes), and text kept word for word in 11 (one timeline label got shorter).
- So the short-scene message is already enough; the one covered text a repair left (phase 35) was in a 50-second scene.

## v14 (phase-44/02): the prompt's tables as lists
Same text as v11's prompt with its three tables written as `- ` lists: 1,298 → 1,234 tokens. Four rerun models, $0.41.
71 of 80 clean (Haiku 19, Gemini 16, GPT 18, Qwen 18), against 74 (v13) and 72 (v11): under the 72 it had to reach, so it was not kept (D-067).
The misses are the usual kinds (Gemini: 3 voices at fixed times that overlap; 3 texts covering texts; Haiku: one `icon` used as an id; Qwen: one empty answer), and answers were longer (Gemini 716 tokens a scene against 629), which spends more than the 64 saved.


## v15 and v16 (phase-124/01): today's guide with `row`
Phase 123 added a `row` line and shortened seven phrases to stay under 1,300 tokens (D-110). Same four models, 20 short
briefs, temperature 0, 16,000 tokens.
- v15 (that guide, 1,297 tokens), $0.40: 68 of 80 clean (Haiku 19, Gemini 14, GPT 19, Qwen 16), under the 72 it had
  to reach. 7 of the 12 misses are voices that start before the one before ends (v13: 3), 5 of them Gemini and Qwen.
- The trimmed phrase that bears on it, `say +0.3s` "(after the one before)", went back; `spin`'s `[origin=x,y]` went
  instead (scale still shows `origin=`): 1,298 tokens.
- v16 (that guide), $0.41: 75 of 80 clean (Haiku 18, Gemini 18, GPT 19, Qwen 20), against v13 74 and v14 71; one
  voice overlap left. Mean .reel tokens as before (Haiku 272, Gemini 632, GPT 330, Qwen 415; Qwen's thinking cut one
  answer short the first time, asked again). Kept (D-111).

## Rows (phase-124/01, `--set row`)
Three briefs that ask for numbers in a row (evals/prompts-row.jsonl), the same four models, v16 guide, $0.15.
- Linear search (a fixed row and a marker): all four wrote `row`. Bubble sort and a queue (boxes that swap or leave):
  none did; they wrote each box as a `rect` and a `text` (7–12 rects), which moving `id-3` of a row would have saved.
- 8 of the 11 answers are clean, 10 compile (Qwen's queue came back empty).

## v17 (phase-125/01): a row's boxes move on their own
The row line became "boxes `id-1`… (label inside); `move id-3` swaps one", paid for by `pulse`'s `min=0.2` and "One
command per line." (1,297 tokens). Same four models and settings, $0.37 (short) and $0.13 (rows).
- Rows: bubble sort and queue answers with `row` 2 of 8 (Haiku bubble, GPT queue; v16 0 of 7), but linear search 2 of
  4 (v16 4 of 4). Three briefs a model is too few to call this a change.
- Short briefs: 70 of 80 clean (Haiku 17, Gemini 16, GPT 19, Qwen 18), under the 72 it had to reach: back to v16's
  guide (D-112).

## v18 (phase-134/01): `words` and stacked bars in the guide
The guide gained a `words id 1s..4s "a,b,c"` row and "`3/1,2/2` stacks (`id-1b`…)" on the chart row, paid for by
shorter wording (`audio=`, languages, waves, `lh=`, "timed to it", "Units", one icon name; 1,299 tokens). Same four
models and settings, $0.41 (short) and $0.09 (two new briefs, `--set turns`).
- New briefs (evals/prompts-turns.jsonl): a stacked chart from 3 of 4 models (GPT drew rects), a changing status label
  with `words` from 2 of 4 (Gemini, Qwen); all 8 compile, 6 clean.
- Short briefs: 72 of 80 clean (Haiku 19, Gemini 16, GPT 19, Qwen 18; one Qwen answer hit the token cap), under the
  75 it had to reach (v16): back to v16's guide (D-118). None of the eight problems touch a trimmed line.

## v16b (phase-135/01): the same guide again
The v16 guide run a second time, same four models and settings, $0.39: 68 of 80 clean (Haiku 17, Gemini 16, GPT 19,
Qwen 16) against 75 the first time. Temperature 0 does not make the providers repeat themselves: one guide spans 68–75.
v18 (72) is inside that span, so the guide is v18, with `words` and stacked bars (D-119). From now on a guide change
is kept when it is at or above the lower run of the guide it replaces (68 for v16).

## v19 (phase-143/01): repeats in the guide
The Easing line became "`ease=…`. `repeat=3` again, `swing=4` back and forth, `steps=6 every=1s` adding up (move,
spin)", paid for by shorter wording (one icon name and `x`, `join=round`, `voice=en-us`, `wave=` on tone and notes, the
stack ids, "Output only the code"; 1,299 tokens). Same four models and settings, $0.37; v18 run again (v18b), $0.41.
- Short briefs: v19 70 of 80 clean (Haiku 18, Gemini 15, GPT 18, Qwen 19); v18b 69 (Haiku 18, Gemini 15, GPT 19,
  Qwen 17), v18 72. 70 is at or above v18's lower run (69): the guide is v19 (D-124).
- 8 answers use the new keys (16 `repeat=`, 10 `swing=`), 7 clean; the one warning is a voice overlap. None of the 10
  problems touches a new key or a trimmed line (one Qwen answer hit the token cap).

## v20 (phase-148/01): `follow` in the guide
A motion row "`follow id 0s..2s path=road turn to=40%` | along a path, `turn` faces ahead", paid for by shorter wording
(the type of the first line, "Languages:", "Style that works", beat and melody notes, "check" among the icons, "(move,
spin)", "words take turns", "stroke draws"; 1,299 tokens). Same four models and settings, $0.37 (short) and $0.11
(four turns briefs, two of them new: a ball thrown in an arc, a car on a winding road).
- Short briefs: 74 of 80 clean (Haiku 19, Gemini 18, GPT 19, Qwen 18), above v19's 70, so above the lower of any two
  v19 runs: the guide is v20 (D-128). v19 was not run a second time; the result could not change.
- 7 short answers use `follow` (6 clean; Haiku's planet answer fails on an unrelated made-up command). All 8 path
  answers (`throw`, `road`) use `follow`, 7 clean; Qwen's throw fails on `ellipse … rx= ry=`.


## Motions past the end (phase 151)
- New warning (`motion-late` in bench/WARNINGS.md): a motion whose span ends after a fixed reel is cut off. 1 of the saved answers has it (a 9 s ticker in a 14 s reel starting at 6.9 s). Counting every `repeat=` past the end gave 17 hits in 7 answers, all loops meant to run to the end (current round a circuit), so repeats, swings and steps are left alone.

## Long videos, v20 (phase-155/01)
Four rerun models, `--set long --tag v20`, $0.26. Against v13: valid 17 of 24 (v13: 15), clean 10 (13). Claude Haiku 5.5 6 / 2 (5 / 5), GPT-6.2 Sol 5 / 4 (5 / 5), Gemini 3.8 Flash 4 / 2 (3 / 1), Qwen 3.8 Flash 2 / 2 (2 / 2).
- Haiku wrote whole-reel times inside parts in 4 of 6 (`count gval 13s..19s` in a part that starts at 13 s and is 14 s long), which is an error. Its v13 answers did not; v20 has the same part line. In all 84 saved long answers, 6 have a time inside a part that is past the part's length and at or after its start in the whole reel (4 of them this run).
- The rest are one each: an unknown icon (`edit`, `zap`), `repeat=` with `swing=` on one line, texts covering texts (3, warnings), and Qwen answering nothing in 4 of 6 (it thinks to the cap, as before).
- New motion in long answers: `repeat=` in 4, `swing=` in 1, no `follow` or `steps=`.
- Next: a part time that is past the part and fits the part read as a whole-reel time is a clear slip, as fixable as `fade id 1s 0` (phase 156).
- Phase 156: such parts are now read from the reel's start with a note (D-132). Rescored: Haiku v20 long 6 / 6 clean, all four models 17 valid / 14 clean (v13 15 / 13). Across saved answers: voice-late 18 → 14, motion-late 5 → 1, never-seen 25 → 21 (bench/WARNINGS.md).

## Spin about the shape (phase 158)
- 26 saved answers (35 lines) spin a shape that has `in=` children without origin=, nearly all an orbit: a small or invisible pivot (or the sun) with the planet `in=` it. The spin turned about the box of pivot and planet, so the sun wobbled and the planet left its ring. It now turns about the pivot (D-133); scores do not change (no warning was involved). Some answers also place the child at relative coordinates (`circle planet 120,0 in=orbit`); in= children use reel coordinates, so those stay wrong.

## Children written relative to the parent (phase 159)
- 10 saved answers (20 children) placed `in=` children as offsets from the parent: labels at `100,30` in a button at 220,150, a toast's icon and texts, a car's wheels at `8,14`, a planet at `120,0` in a pivot. They now warn with the reel position they may mean (D-134; `relative-child` in bench/WARNINGS.md, 8 answers with today's scoring). Clean counts: v11 72 → 71, v13 74 → 73 (Gemini's login toast). bench/REPAIR.md stays the record of its run (74 then).

## Words a line does not read (phase 161)
- A positional word that no motion reads is now a warning (D-135). In saved answers: 6 lines in 2 answers (`type id 0.5s..2s print('Hello,')`: the text written on the type line, where it is not read); those answers already had other warnings, so no clean count changes. My own `move moon 1.5s..5s 0,84` in phase 160 was the case that showed it.

## First problem per answer

- anthropic--claude-haiku-5.5/code: line 15: voice ends at 11.42s, after the reel (8s)
- anthropic--claude-haiku-5.5/steps: line 37: voice starts at 2.40s while line 36 speaks until 3.29s; move it to 3.5s or later (or write say +0.2s)
- anthropic--claude-haiku-5.5/compare: line 38: voice starts at 6.40s while line 37 speaks until 7.61s; move it to 7.8s or later (or write say +0.2s)
- anthropic--claude-haiku-5.5@v10/ohm: line 48: voice starts at 10.50s while line 47 speaks until 11.02s; move it to 11.2s or later (or write say +0.2s)
- anthropic--claude-haiku-5.5@v10/code: line 10: this fade starts at 6s while line 8 is still fading "out" until 6.6s; start it later
- anthropic--claude-haiku-5.5@v11/countdown: line 2: text "three" covers text "two" (line 3) at 1.01s; both show at once; hide one first or move it
- anthropic--claude-haiku-5.5@v12/countdown: line 2: text "n3" covers text "n2" (line 3) at 0.01s; both show at once; hide one first or move it
- anthropic--claude-haiku-5.5@v12/timeline: line 19: text "l2" covers text "l3" (line 20) at 5.75s; both show at once; hide one first or move it
- anthropic--claude-haiku-5.5@v13/ohm: line 42: voice ends at 14.23s, after the reel (12s)
- anthropic--claude-haiku-5.5@v14/weather: line 7: no object "icon": write the shape first, e.g. rect icon 20,20 120x60 (ids so far: card, cloud, temp)
- anthropic--claude-haiku-5.5@v16/request: line 41: voice starts at 5.60s while line 40 speaks until 6.45s; move it to 6.6s or later (or write say +0.2s)
- anthropic--claude-haiku-5.5@v16/planet: line 7: circle "planet" is at 110,0, far from "pivot" (line 6); in= children use reel coordinates, so did you mean 430,180 (110,0 from its centre)?
- anthropic--claude-haiku-5.5@v16b/login: line 22: unknown sfx "tap" (chime, beep, pop, click, whoosh, success, error)
- anthropic--claude-haiku-5.5@v16b/request: line 53: voice starts at 6.20s while line 52 speaks until 7.24s; move it to 7.4s or later (or write say +0.2s)
- anthropic--claude-haiku-5.5@v17/code: line 10: voice ends at 9.86s, after the reel (8s)
- anthropic--claude-haiku-5.5@v17/planet: line 6: circle "planet" is at 120,0, far from "orbit" (line 5); in= children use reel coordinates, so did you mean 440,180 (120,0 from its centre)?
- anthropic--claude-haiku-5.5@v17/steps: line 26: voice starts at 4.60s while line 25 speaks until 5.27s; move it to 5.5s or later (or write say +0.2s)
- anthropic--claude-haiku-5.5@v18/countdown: line 1: nothing is visible at the poster frame (3s): every shape is faded, hidden or scaled to 0 then; most shapes are on screen at 2.5s (poster=2.5)
- anthropic--claude-haiku-5.5@v18/steps: line 28: voice starts at 2.60s while line 27 speaks until 3.40s; move it to 3.6s or later (or write say +0.2s)
- anthropic--claude-haiku-5.5@v18b/code: line 9: voice ends at 11.56s, after the reel (9s)
- anthropic--claude-haiku-5.5@v18b/steps: line 30: voice starts at 2.60s while line 29 speaks until 3.15s; move it to 3.4s or later (or write say +0.2s)
- anthropic--claude-haiku-5.5@v19/request: line 32: voice starts at 3.60s while line 31 speaks until 4.59s; move it to 4.8s or later (or write say +0.2s)
- anthropic--claude-haiku-5.5@v19/planet: line 4: "arm" is never visible: it has op=0 and nothing fades it in; remove op= or add a fade
- anthropic--claude-haiku-5.5@v19/steps: line 25: voice starts at 4.60s while line 17 speaks until 5.15s; move it to 5.3s or later (or write say +0.2s)
- anthropic--claude-haiku-5.5@v20/ohm: line 46: voice starts at 6.20s while line 45 speaks until 6.84s; move it to 7.0s or later (or write say +0.2s)
- anthropic--claude-haiku-5.5@v20/planet: line 4: unknown command "rect_placeholder"
- anthropic--claude-haiku-5.5@v7/steps: line 30: voice starts at 5.70s while line 21 speaks until 6.22s; move it to 6.4s or later (or write say +0.2s)
- anthropic--claude-haiku-5.5@v8/ohm: line 75: voice starts at 9.20s while line 74 speaks until 9.73s; move it to 9.9s or later (or write say +0.2s)
- anthropic--claude-haiku-5.5@v8/request: line 18: no object "u": write the shape first, e.g. rect u 20,20 120x60 (ids so far: user, server, database, tu, ts, td, l1, l2)
- anthropic--claude-haiku-5.5@v8/error: line 3: icon "warn" covers text "msg" (line 4) at 0.93s; text is centred on x: anchor=start after the icon, or move one
- anthropic--claude-opus-5.5/ohm: line 118: voice starts at 7.90s while line 117 speaks until 8.63s; move it to 8.8s or later (or write say +0.2s)
- anthropic--claude-opus-5.5/compare: line 52: voice starts at 3.70s while line 40 speaks until 4.22s; move it to 4.4s or later (or write say +0.2s)
- anthropic--claude-opus-5.5/timeline: line 51: voice starts at 6.00s while line 50 speaks until 6.69s; move it to 6.9s or later (or write say +0.2s)
- anthropic--claude-opus-5.5@v2/timeline: line 54: voice starts at 4.70s while line 45 speaks until 5.28s; move it to 5.5s or later (or write say +0.2s)
- anthropic--claude-sonnet-5.5/bars: line 50: voice starts at 3.40s while line 49 speaks until 4.44s; move it to 4.6s or later (or write say +0.2s)
- anthropic--claude-sonnet-5.5/request: line 57: voice starts at 3.60s while line 56 speaks until 4.13s; move it to 4.3s or later (or write say +0.2s)
- anthropic--claude-sonnet-5.5@v2/ohm: line 107: voice starts at 3.50s while line 106 speaks until 4.11s; move it to 4.3s or later (or write say +0.2s)
- deepseek--deepseek-v4.1-flash/bars: line 62: voice starts at 4.40s while line 61 speaks until 5.74s; move it to 5.9s or later (or write say +0.2s)
- deepseek--deepseek-v4.1-flash/ohm: no reel line in the answer
- deepseek--deepseek-v4.1-flash/request: line 56: voice starts at 5.50s while line 55 speaks until 6.22s; move it to 6.4s or later (or write say +0.2s)
- deepseek--deepseek-v4.1-flash/steps: line 55: voice starts at 1.80s while line 54 speaks until 2.92s; move it to 3.1s or later (or write say +0.2s)
- deepseek--deepseek-v4.1-flash/compare: line 42: voice starts at 4.60s while line 41 speaks until 5.25s; move it to 5.4s or later (or write say +0.2s)
- deepseek--deepseek-v4.1-flash/timeline: line 52: voice starts at 2.20s while line 51 speaks until 2.96s; move it to 3.2s or later (or write say +0.2s)
- deepseek--deepseek-v4.1-flash@v2/traffic: no reel line in the answer
- deepseek--deepseek-v4.1-flash@v2/ohm: no reel line in the answer
- deepseek--deepseek-v4.1-flash@v2/request: no reel line in the answer
- deepseek--deepseek-v4.1-flash@v2/progress: line 6: text "p0" covers text "p1" (line 7) at 0.25s; both show at once; hide one first or move it
- deepseek--deepseek-v4.1-flash@v3/bars: no reel line in the answer
- deepseek--deepseek-v4.1-flash@v3/ohm: no reel line in the answer
- google--gemini-3.8-flash/pie-less: line 40: voice starts at 4.00s while line 38 speaks until 4.84s; move it to 5.0s or later (or write say +0.2s)
- google--gemini-3.8-flash/request: line 37: voice starts at 2.60s while line 30 speaks until 3.35s; move it to 3.5s or later (or write say +0.2s)
- google--gemini-3.8-flash/steps: line 43: voice starts at 5.00s while line 30 speaks until 5.92s; move it to 6.1s or later (or write say +0.2s)
- google--gemini-3.8-flash/timeline: line 48: voice starts at 3.30s while line 34 speaks until 5.67s; move it to 5.9s or later (or write say +0.2s)
- google--gemini-3.8-flash@v10/countdown: line 4: "pulse" is never visible: it has op=0 and nothing fades it in; remove op= or add a fade
- google--gemini-3.8-flash@v10/bars: line 34: voice starts at 2.70s while line 33 speaks until 3.37s; move it to 3.6s or later (or write say +0.2s)
- google--gemini-3.8-flash@v10/ohm: line 32: "badge_v" is never visible: lines 35, 36 keep it at 0 for the whole reel
- google--gemini-3.8-flash@v10/login: line 56: voice starts at 1.90s while line 29 speaks until 2.54s; move it to 2.7s or later (or write say +0.2s)
- google--gemini-3.8-flash@v10/request: line 80: voice starts at 2.80s while line 79 speaks until 3.57s; move it to 3.8s or later (or write say +0.2s)
- google--gemini-3.8-flash@v10/steps: line 62: voice starts at 2.40s while line 60 speaks until 3.34s; move it to 3.5s or later (or write say +0.2s)
- google--gemini-3.8-flash@v10/timeline: line 48: voice starts at 2.60s while line 47 speaks until 3.22s; move it to 3.4s or later (or write say +0.2s)
- google--gemini-3.8-flash@v11/countdown: line 1: nothing is visible at the poster frame (3.5s): every shape is faded, hidden or scaled to 0 then; most shapes are on screen at 2.8s (poster=2.8)
- google--gemini-3.8-flash@v11/bars: line 39: voice starts at 1.80s while line 30 speaks until 2.40s; move it to 2.6s or later (or write say +0.2s)
- google--gemini-3.8-flash@v11/ohm: line 92: voice ends at 13.12s, after the reel (12.5s)
- google--gemini-3.8-flash@v11/code: line 13: text "pmark" covers text "out" (line 14) at 3.61s; both show at once; hide one first or move it
- google--gemini-3.8-flash@v11/steps: line 51: voice starts at 2.60s while line 46 speaks until 3.92s; move it to 4.1s or later (or write say +0.2s)
- google--gemini-3.8-flash@v12/logo: line 3: "glow" is never visible: op=0.08 multiplies its fades (up to 0.12), so it shows at most 1 %; drop op= or fade to 1
- google--gemini-3.8-flash@v12/countdown: line 4: "pulse" is never visible: it has op=0 and nothing fades it in; remove op= or add a fade
- google--gemini-3.8-flash@v12/ohm: line 43: voice starts at 2.80s while line 39 speaks until 4.62s; move it to 4.8s or later (or write say +0.2s)
- google--gemini-3.8-flash@v12/code: line 33: text "pmt" covers text "res" (line 34) at 4.75s; both show at once; hide one first or move it
- google--gemini-3.8-flash@v12/steps: line 45: voice starts at 4.80s while line 40 speaks until 5.92s; move it to 6.1s or later (or write say +0.2s)
- google--gemini-3.8-flash@v12/outro: line 4: "glow1" is never visible: op=0.07 multiplies its fades (up to 0.07), so it shows at most 0.5 %; drop op= or fade to 1
- google--gemini-3.8-flash@v13/login: line 18: icon "toast_ico" is at 22,22, far from "toast" (line 17); in= children use reel coordinates, so did you mean 222,38 (22,22 from its top-left corner)?
- google--gemini-3.8-flash@v13/steps: line 42: voice starts at 2.70s while line 28 speaks until 3.55s; move it to 3.7s or later (or write say +0.2s)
- google--gemini-3.8-flash@v13/timeline: line 52: voice starts at 2.60s while line 43 speaks until 3.18s; move it to 3.4s or later (or write say +0.2s)
- google--gemini-3.8-flash@v14/pie-less: line 10: text "label" covers text "other" (line 11) at 3.71s; both show at once; hide one first or move it
- google--gemini-3.8-flash@v14/steps: line 37: voice starts at 2.40s while line 32 speaks until 2.98s; move it to 3.2s or later (or write say +0.2s)
- google--gemini-3.8-flash@v14/timeline: line 61: voice starts at 2.50s while line 58 speaks until 3.21s; move it to 3.4s or later (or write say +0.2s)
- google--gemini-3.8-flash@v15/countdown: line 3: "glow" is never visible: op=0.06 multiplies its fades (up to 0.25), so it shows at most 1.5 %; drop op= or fade to 1
- google--gemini-3.8-flash@v15/bars: line 46: voice starts at 3.20s while line 28 speaks until 4.06s; move it to 4.3s or later (or write say +0.2s)
- google--gemini-3.8-flash@v15/ohm: line 91: voice ends at 14.66s, after the reel (12s)
- google--gemini-3.8-flash@v15/code: line 10: text "num1" covers text "l1" (line 14) at 0.81s; both show at once; hide one first or move it
- google--gemini-3.8-flash@v15/steps: line 34: voice starts at 2.60s while line 17 speaks until 3.52s; move it to 3.7s or later (or write say +0.2s)
- google--gemini-3.8-flash@v15/timeline: line 38: voice starts at 2.80s while line 26 speaks until 3.76s; move it to 4.0s or later (or write say +0.2s)
- google--gemini-3.8-flash@v16/ohm: line 58: voice ends at 12.83s, after the reel (11s)
- google--gemini-3.8-flash@v16/login: line 34: color needs "#from>#to"
- google--gemini-3.8-flash@v16/request: line 77: voice starts at 2.40s while line 76 speaks until 3.37s; move it to 3.6s or later (or write say +0.2s)
- google--gemini-3.8-flash@v16b/countdown: line 45: unknown wave "triangle" (sine, tri, square, saw, bell)
- google--gemini-3.8-flash@v16b/ohm: line 76: voice ends at 11.33s, after the reel (11s)
- google--gemini-3.8-flash@v16b/request: line 13: text "lbl-server" covers text "tag-res" (line 31) at 4s; both show at once; hide one first or move it
- google--gemini-3.8-flash@v16b/steps: line 16: text "d1" covers text "d2" (line 24) at 2.71s; both show at once; hide one first or move it
- google--gemini-3.8-flash@v16b/outro: line 4: "glow" is never visible: op=0.08 multiplies its fades (up to 0.12), so it shows at most 1 %; drop op= or fade to 1
- google--gemini-3.8-flash@v17/ohm: no reel line in the answer
- google--gemini-3.8-flash@v17/steps: line 50: voice starts at 2.70s while line 42 speaks until 3.55s; move it to 3.7s or later (or write say +0.2s)
- google--gemini-3.8-flash@v17/bilingual: line 11: text "tag1" covers text "hi1" (line 12) at 0.86s; both show at once; hide one first or move it
- google--gemini-3.8-flash@v18/logo: line 20: "core" is never visible: lines 21, 22, 23 keep it at 0 for the whole reel
- google--gemini-3.8-flash@v18/planet: line 21: "arm" is never visible: it has op=0 and nothing fades it in; remove op= or add a fade
- google--gemini-3.8-flash@v18/steps: line 29: voice starts at 2.60s while line 17 speaks until 3.20s; move it to 3.4s or later (or write say +0.2s)
- google--gemini-3.8-flash@v18/error: line 14: icon "badge" covers text "label" (line 15) at 1.21s; text is centred on x: anchor=start after the icon, or move one
- google--gemini-3.8-flash@v18b/hello: line 3: "glow" is never visible: op=0.12 multiplies its fades (up to 0.12), so it shows at most 1.4 %; drop op= or fade to 1
- google--gemini-3.8-flash@v18b/traffic: line 36: text "lbl_r" covers text "lbl_r_lit" (line 49) at 0.51s; both show at once; hide one first or move it
- google--gemini-3.8-flash@v18b/ohm: line 96: voice ends at 13.65s, after the reel (12s)
- google--gemini-3.8-flash@v18b/planet: line 22: "pivot" is never visible: it has op=0 and nothing fades it in; remove op= or add a fade
- google--gemini-3.8-flash@v18b/steps: line 31: voice starts at 2.70s while line 18 speaks until 3.28s; move it to 3.5s or later (or write say +0.2s)
- google--gemini-3.8-flash@v18b/error: line 7: "xmark" is never visible: it has op=0 and nothing fades it in; remove op= or add a fade
- google--gemini-3.8-flash@v19/countdown: line 4: "pulse_ring" is never visible: it has op=0 and nothing fades it in; remove op= or add a fade
- google--gemini-3.8-flash@v19/ohm: line 63: voice starts at 3.80s while line 61 speaks until 5.13s; move it to 5.3s or later (or write say +0.2s)
- google--gemini-3.8-flash@v19/planet: line 26: "system" is never visible: it has op=0 and nothing fades it in; remove op= or add a fade
- google--gemini-3.8-flash@v19/progress: line 21: words needs two or more words with commas, e.g. words status 6s..6.05s "one,two,three"
- google--gemini-3.8-flash@v19/timeline: line 43: voice starts at 2.60s while line 35 speaks until 3.61s; move it to 3.8s or later (or write say +0.2s)
- google--gemini-3.8-flash@v2/hello: line 3: "glow" is never visible: op=0.12 multiplies its fades (up to 0.12), so it shows at most 1.4 %; drop op= or fade to 1
- google--gemini-3.8-flash@v2/bars: line 72: voice starts at 3.20s while line 71 speaks until 3.70s; move it to 3.9s or later (or write say +0.2s)
- google--gemini-3.8-flash@v2/ohm: line 93: voice starts at 4.50s while line 91 speaks until 5.73s; move it to 5.9s or later (or write say +0.2s)
- google--gemini-3.8-flash@v2/request: line 98: voice starts at 5.20s while line 94 speaks until 6.04s; move it to 6.2s or later (or write say +0.2s)
- google--gemini-3.8-flash@v2/steps: line 45: voice starts at 4.50s while line 32 speaks until 5.69s; move it to 5.9s or later (or write say +0.2s)
- google--gemini-3.8-flash@v2/compare: line 61: voice starts at 2.20s while line 60 speaks until 2.90s; move it to 3.1s or later (or write say +0.2s)
- google--gemini-3.8-flash@v2/timeline: line 71: voice starts at 2.50s while line 70 speaks until 3.55s; move it to 3.7s or later (or write say +0.2s)
- google--gemini-3.8-flash@v20/bars: no reel line in the answer
- google--gemini-3.8-flash@v20/steps: line 42: voice starts at 4.50s while line 37 speaks until 5.39s; move it to 5.6s or later (or write say +0.2s)
- google--gemini-3.8-flash@v20/progress: line 24: words needs two or more words with commas, e.g. words status 5.8s "one,two,three"
- google--gemini-3.8-flash@v3/login: line 60: voice starts at 3.00s while line 59 speaks until 3.64s; move it to 3.8s or later (or write say +0.2s)
- google--gemini-3.8-flash@v3/steps: line 38: voice starts at 3.00s while line 33 speaks until 3.62s; move it to 3.8s or later (or write say +0.2s)
- google--gemini-3.8-flash@v5/hello: line 2: "glow" is never visible: op=0.12 multiplies its fades (up to 0.12), so it shows at most 1.4 %; drop op= or fade to 1
- google--gemini-3.8-flash@v5/ohm: line 85: voice starts at 7.40s while line 84 speaks until 8.20s; move it to 8.4s or later (or write say +0.2s)
- google--gemini-3.8-flash@v5/request: line 75: voice starts at 4.80s while line 74 speaks until 5.65s; move it to 5.8s or later (or write say +0.2s)
- google--gemini-3.8-flash@v5/steps: line 45: voice starts at 4.40s while line 32 speaks until 5.42s; move it to 5.6s or later (or write say +0.2s)
- google--gemini-3.8-flash@v5/jingle: line 4: expected a WxH size, e.g. 120x60, got "24"
- google--gemini-3.8-flash@v5/compare: line 64: voice starts at 4.80s while line 62 speaks until 6.76s; move it to 7.0s or later (or write say +0.2s)
- google--gemini-3.8-flash@v5/timeline: line 60: voice starts at 2.50s while line 57 speaks until 3.61s; move it to 3.8s or later (or write say +0.2s)
- google--gemini-3.8-flash@v6/ohm: line 63: expected an x,y pair, e.g. 120,80, got "0=-30"
- google--gemini-3.8-flash@v6/request: line 69: voice starts at 2.80s while line 65 speaks until 3.45s; move it to 3.7s or later (or write say +0.2s)
- google--gemini-3.8-flash@v6/steps: line 32: voice starts at 2.30s while line 19 speaks until 2.98s; move it to 3.2s or later (or write say +0.2s)
- google--gemini-3.8-flash@v6/timeline: line 52: voice starts at 2.80s while line 35 speaks until 3.52s; move it to 3.7s or later (or write say +0.2s)
- google--gemini-3.8-flash@v6/outro: line 3: "glow" is never visible: op=0.1 multiplies its fades (up to 0.12), so it shows at most 1.2 %; drop op= or fade to 1
- google--gemini-3.8-flash@v7/ohm: line 93: voice starts at 3.30s while line 91 speaks until 5.79s; move it to 6.0s or later (or write say +0.2s)
- google--gemini-3.8-flash@v7/request: line 77: voice starts at 4.60s while line 73 speaks until 5.34s; move it to 5.5s or later (or write say +0.2s)
- google--gemini-3.8-flash@v7/steps: line 46: voice starts at 4.30s while line 33 speaks until 5.17s; move it to 5.4s or later (or write say +0.2s)
- google--gemini-3.8-flash@v7/bilingual: line 11: text "t1_code" covers text "t1_text" (line 12) at 1.71s; both show at once; hide one first or move it
- google--gemini-3.8-flash@v7/compare: line 20: fade needs an id and a time, e.g. fade box 0s..0.5s
- google--gemini-3.8-flash@v7/timeline: line 65: voice starts at 2.80s while line 64 speaks until 4.21s; move it to 4.4s or later (or write say +0.2s)
- google--gemini-3.8-flash@v8/bars: line 62: voice starts at 3.50s while line 61 speaks until 4.06s; move it to 4.3s or later (or write say +0.2s)
- google--gemini-3.8-flash@v8/ohm: line 86: voice starts at 3.70s while line 83 speaks until 4.32s; move it to 4.5s or later (or write say +0.2s)
- google--gemini-3.8-flash@v8/request: line 53: voice starts at 2.80s while line 49 speaks until 3.96s; move it to 4.2s or later (or write say +0.2s)
- google--gemini-3.8-flash@v8/code: line 21: text "prompt" covers text "out" (line 22) at 5.21s; both show at once; hide one first or move it
- google--gemini-3.8-flash@v8/steps: line 62: voice starts at 4.90s while line 52 speaks until 6.02s; move it to 6.2s or later (or write say +0.2s)
- google--gemini-3.8-flash@v8/timeline: line 52: voice starts at 4.00s while line 38 speaks until 5.36s; move it to 5.6s or later (or write say +0.2s)
- google--gemini-3.8-flash@v8/error: line 14: icon "err_ico" covers text "err_txt" (line 15) at 1.43s; text is centred on x: anchor=start after the icon, or move one
- google--gemini-3.8-flash@v9/bars: line 34: voice starts at 3.50s while line 27 speaks until 4.25s; move it to 4.4s or later (or write say +0.2s)
- google--gemini-3.8-flash@v9/request: line 83: voice starts at 2.50s while line 82 speaks until 3.29s; move it to 3.5s or later (or write say +0.2s)
- google--gemini-3.8-flash@v9/steps: line 46: voice starts at 5.20s while line 33 speaks until 5.87s; move it to 6.1s or later (or write say +0.2s)
- meta-llama--llama-4-maverick/countdown: line 6: duplicate id "num": line 2 already has it; give each shape its own id, e.g. num2
- meta-llama--llama-4-maverick/bars: line 26: voice starts at 2.60s while line 25 speaks until 4.27s; move it to 4.5s or later (or write say +0.2s)
- meta-llama--llama-4-maverick/ohm: line 5: bad id "bat+": an id is a word written before the position, e.g. text t 160,40 "Hello"
- meta-llama--llama-4-maverick/login: line 5: unknown key y= (ignored)
- meta-llama--llama-4-maverick/request: line 30: voice starts at 3.70s while line 23 speaks until 4.23s; move it to 4.4s or later (or write say +0.2s)
- meta-llama--llama-4-maverick/steps: line 15: text "num3" covers text "t3" (line 16) at 4s; both show at once; hide one first or move it
- meta-llama--llama-4-maverick/outro: line 8: unknown key by= (ignored)
- meta-llama--llama-4-maverick@v2/countdown: line 4: duplicate id "count": line 2 already has it; give each shape its own id, e.g. count2
- meta-llama--llama-4-maverick@v2/bars: line 20: voice starts at 1.60s while line 19 speaks until 3.27s; move it to 3.5s or later (or write say +0.2s)
- meta-llama--llama-4-maverick@v2/ohm: line 51: voice starts at 2.50s while line 50 speaks until 5.06s; move it to 5.3s or later (or write say +0.2s)
- meta-llama--llama-4-maverick@v2/request: line 21: voice starts at 2.00s while line 17 speaks until 2.72s; move it to 2.9s or later (or write say +0.2s)
- meta-llama--llama-4-maverick@v2/code: line 4: "c" is already typed by line 3
- meta-llama--llama-4-maverick@v2/planet: line 4: unknown key spin= (ignored)
- meta-llama--llama-4-maverick@v2/steps: line 25: voice starts at 1.30s while line 24 speaks until 3.33s; move it to 3.5s or later (or write say +0.2s)
- meta-llama--llama-4-maverick@v2/compare: line 3: duplicate id "a": line 2 already has it; give each shape its own id, e.g. a2
- meta-llama--llama-4-maverick@v2/outro: line 5: icon "arrow" covers text "subscribe" (line 4) at 0.5s; text is centred on x: anchor=start after the icon, or move one
- meta-llama--llama-4-maverick@v3/logo: line 3: unknown key x= (ignored)
- meta-llama--llama-4-maverick@v3/countdown: line 5: duplicate id "count": line 2 already has it; give each shape its own id, e.g. count2
- meta-llama--llama-4-maverick@v3/bars: line 17: voice starts at 2.00s while line 15 speaks until 2.72s; move it to 2.9s or later (or write say +0.2s)
- meta-llama--llama-4-maverick@v3/ohm: line 87: voice starts at 2.00s while line 86 speaks until 5.22s; move it to 5.4s or later (or write say +0.2s)
- meta-llama--llama-4-maverick@v3/request: line 42: voice starts at 3.10s while line 41 speaks until 4.13s; move it to 4.3s or later (or write say +0.2s)
- meta-llama--llama-4-maverick@v3/code: line 4: "c" is already typed by line 3
- meta-llama--llama-4-maverick@v3/planet: line 4: unknown key spin= (ignored)
- meta-llama--llama-4-maverick@v3/steps: line 29: voice starts at 3.80s while line 28 speaks until 5.01s; move it to 5.2s or later (or write say +0.2s)
- meta-llama--llama-4-maverick@v3/bilingual: line 4: unknown command "Merhaba"
- meta-llama--llama-4-maverick@v3/compare: line 12: voice starts at 2.50s while line 11 speaks until 3.01s; move it to 3.2s or later (or write say +0.2s)
- meta-llama--llama-4-maverick@v3/outro: line 2: bad number "", e.g. 12
- openai--gpt-6.2-sol/ohm: line 42: voice starts at 6.80s while line 41 speaks until 8.61s; move it to 8.8s or later (or write say +0.2s)
- openai--gpt-6.2-sol/progress: line 36: "p100" is never visible: it shows at 5s, the end of the 5s reel; show it earlier or make the reel longer
- openai--gpt-6.2-sol/error: line 4: text "mark" covers text "message" (line 5) at 1.11s; both show at once; hide one first or move it
- openai--gpt-6.2-sol@v10/code: line 6: text "outputLabel" covers text "output" (line 7) at 4s; both show at once; hide one first or move it
- openai--gpt-6.2-sol@v10/steps: line 5: text "num1" covers text "heading1" (line 6) at 1s; both show at once; hide one first or move it
- openai--gpt-6.2-sol@v10/compare: line 19: voice starts at 4.00s while line 18 speaks until 4.64s; move it to 4.8s or later (or write say +0.2s)
- openai--gpt-6.2-sol@v11/request: line 47: voice starts at 6.10s while line 46 speaks until 6.77s; move it to 7.0s or later (or write say +0.2s)
- openai--gpt-6.2-sol@v12/code: line 8: text "label" covers text "result" (line 9) at 4.21s; both show at once; hide one first or move it
- openai--gpt-6.2-sol@v12/steps: line 5: text "number1" covers text "title1" (line 6) at 0.91s; both show at once; hide one first or move it
- openai--gpt-6.2-sol@v13/ohm: line 34: voice starts at 8.30s while line 33 speaks until 9.05s; move it to 9.2s or later (or write say +0.2s)
- openai--gpt-6.2-sol@v14/pie-less: line 6: text "percent" covers text "caption" (line 7) at 1s; both show at once; hide one first or move it
- openai--gpt-6.2-sol@v14/ohm: line 8: text "plus" covers text "batteryLabel" (line 10) at 0.01s; both show at once; hide one first or move it
- openai--gpt-6.2-sol@v14/code: line 9: voice ends at 9.59s, after the reel (8s)
- openai--gpt-6.2-sol@v15/login: line 13: this color starts at 1.56s while line 12 is still changing "login" until 1.65s; start it later
- openai--gpt-6.2-sol@v15/request: line 28: voice starts at 6.05s while line 27 speaks until 6.73s; move it to 6.9s or later (or write say +0.2s)
- openai--gpt-6.2-sol@v16/request: line 23: voice starts at 3.95s while line 22 speaks until 4.92s; move it to 5.1s or later (or write say +0.2s)
- openai--gpt-6.2-sol@v16/outro: line 4: text "label" is at 98,37, far from "button" (line 3); in= children use reel coordinates, so did you mean 320,220 (98,37 from its top-left corner)?
- openai--gpt-6.2-sol@v16b/login: line 16: this color starts at 1.45s while line 15 is still changing "button" until 1.55s; start it later
- openai--gpt-6.2-sol@v17/ohm: line 42: voice starts at 2.50s while line 41 speaks until 3.02s; move it to 3.2s or later (or write say +0.2s)
- openai--gpt-6.2-sol@v17/request: line 44: voice starts at 6.15s while line 43 speaks until 7.03s; move it to 7.2s or later (or write say +0.2s)
- openai--gpt-6.2-sol@v18/ohm: line 78: voice starts at 9.00s while line 77 speaks until 9.92s; move it to 10.1s or later (or write say +0.2s)
- openai--gpt-6.2-sol@v18b/request: line 37: voice starts at 6.10s while line 36 speaks until 6.61s; move it to 6.8s or later (or write say +0.2s)
- openai--gpt-6.2-sol@v19/login: line 11: this color starts at 1.32s while line 10 is still changing "button" until 1.4s; start it later
- openai--gpt-6.2-sol@v19/request: line 34: voice starts at 6.15s while line 33 speaks until 6.95s; move it to 7.1s or later (or write say +0.2s)
- openai--gpt-6.2-sol@v2/error: line 4: text "mark" covers text "message" (line 5) at 0.97s; both show at once; hide one first or move it
- openai--gpt-6.2-sol@v20/request: line 32: voice starts at 6.05s while line 31 speaks until 7.03s; move it to 7.2s or later (or write say +0.2s)
- openai--gpt-6.2-sol@v5/ohm: line 61: move "m" ends at 15.9s, past the end of the 14s reel, so it is cut off; make the reel 15.9s or longer, or end it sooner
- openai--gpt-6.2-sol@v5/request: line 33: voice starts at 5.95s while line 32 speaks until 6.78s; move it to 7.0s or later (or write say +0.2s)
- openai--gpt-6.2-sol@v5/steps: line 6: text "num1" covers text "title1" (line 7) at 1s; both show at once; hide one first or move it
- openai--gpt-6.2-sol@v6/ohm: line 50: voice starts at 6.60s while line 49 speaks until 7.74s; move it to 7.9s or later (or write say +0.2s)
- openai--gpt-6.2-sol@v6/request: line 43: voice starts at 2.40s while line 42 speaks until 3.00s; move it to 3.2s or later (or write say +0.2s)
- openai--gpt-6.2-sol@v7/login: line 12: icon "checkMark" covers text "toastText" (line 13) at 2.09s; move one of them
- openai--gpt-6.2-sol@v7/request: line 42: voice starts at 4.35s while line 41 speaks until 4.95s; move it to 5.1s or later (or write say +0.2s)
- openai--gpt-6.2-sol@v8/ohm: line 64: voice starts at 9.00s while line 63 speaks until 10.47s; move it to 10.7s or later (or write say +0.2s)
- openai--gpt-6.2-sol@v8/request: line 44: voice starts at 4.45s while line 43 speaks until 5.30s; move it to 5.5s or later (or write say +0.2s)
- openai--gpt-6.2-sol@v9/login: line 17: this color starts at 1.25s while line 16 is still changing "button" until 1.32s; start it later
- qwen--qwen3.8-flash/hello: line 1: nothing is visible at the poster frame (0s): every shape is faded, hidden or scaled to 0 then; most shapes are on screen at 2.5s (poster=2.5)
- qwen--qwen3.8-flash/ohm: no reel line in the answer
- qwen--qwen3.8-flash/request: no reel line in the answer
- qwen--qwen3.8-flash@v10/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v11/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v11/request: line 34: 4.4s..1.0s ends before it starts; a span is start..end (4.4s..5.4s lasts 1 s)
- qwen--qwen3.8-flash@v11/outro: line 4: text "sub" is at 95,29, far from "btn" (line 3); in= children use reel coordinates, so did you mean 320,239 (95,29 from its top-left corner)?
- qwen--qwen3.8-flash@v12/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v13/traffic: no reel line in the answer
- qwen--qwen3.8-flash@v13/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v13b/pie-less: line 4: unknown icon "water" (check x plus minus arrow-right arrow-left arrow-up arrow-down play pause user phone laptop server cloud database lock key mail chat bell star heart home gear search clock chart battery wifi bolt file folder code cpu globe sun moon camera cart flag pin warning info)
- qwen--qwen3.8-flash@v13b/ohm: line 84: voice starts at 2.20s while line 83 speaks until 4.52s; move it to 4.7s or later (or write say +0.2s)
- qwen--qwen3.8-flash@v13b/login: line 42: expected a time span like 1s..2.5s, got "1..1.25..1"
- qwen--qwen3.8-flash@v13b/request: line 45: voice ends at 8.08s, after the reel (8s)
- qwen--qwen3.8-flash@v13b/code: line 17: voice ends at 12.82s, after the reel (10s)
- qwen--qwen3.8-flash@v13b/steps: line 33: voice starts at 4.80s while line 32 speaks until 5.71s; move it to 5.9s or later (or write say +0.2s)
- qwen--qwen3.8-flash@v13b/timeline: line 42: voice starts at 2.80s while line 41 speaks until 3.73s; move it to 3.9s or later (or write say +0.2s)
- qwen--qwen3.8-flash@v14/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v15/bars: line 30: voice starts at 2.10s while line 29 speaks until 3.33s; move it to 3.5s or later (or write say +0.2s)
- qwen--qwen3.8-flash@v15/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v15/request: line 45: voice starts at 6.00s while line 44 speaks until 6.91s; move it to 7.1s or later (or write say +0.2s)
- qwen--qwen3.8-flash@v16/planet: line 9: circle "planetGlow" is at 70,0, far from "pivot" (line 8); in= children use reel coordinates, so did you mean 390,180 (70,0 from its centre)?
- qwen--qwen3.8-flash@v16b/bars: line 33: voice starts at 1.30s while line 32 speaks until 1.87s; move it to 2.1s or later (or write say +0.2s)
- qwen--qwen3.8-flash@v16b/login: line 12: unknown icon "undefined" (check x plus minus arrow-right arrow-left arrow-up arrow-down play pause user phone laptop server cloud database lock key mail chat bell star heart home gear search clock chart battery wifi bolt file folder code cpu globe sun moon camera cart flag pin warning info)
- qwen--qwen3.8-flash@v16b/request: line 29: voice starts at 4.00s while line 28 speaks until 4.52s; move it to 4.7s or later (or write say +0.2s)
- qwen--qwen3.8-flash@v16b/weather: line 3: unknown icon "undefined" (check x plus minus arrow-right arrow-left arrow-up arrow-down play pause user phone laptop server cloud database lock key mail chat bell star heart home gear search clock chart battery wifi bolt file folder code cpu globe sun moon camera cart flag pin warning info)
- qwen--qwen3.8-flash@v17/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v17/request: line 37: voice starts at 3.00s while line 34 speaks until 3.51s; move it to 3.7s or later (or write say +0.2s)
- qwen--qwen3.8-flash@v18/login: no reel line in the answer
- qwen--qwen3.8-flash@v18b/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v18b/login: line 7: text "btnTxt" is at 60,24, far from "button" (line 6); in= children use reel coordinates, so did you mean 320,174 (60,24 from its top-left corner)?
- qwen--qwen3.8-flash@v18b/compare: line 34: voice starts at 4.00s while line 33 speaks until 4.75s; move it to 4.9s or later (or write say +0.2s)
- qwen--qwen3.8-flash@v19/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v2/bars: line 12: line needs an id and a position, e.g. line l 20,90 300,90 stroke=#ffffff
- qwen--qwen3.8-flash@v2/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v2/request: no reel line in the answer
- qwen--qwen3.8-flash@v2/steps: line 9: text "num1" covers text "title1" (line 10) at 0.81s; both show at once; hide one first or move it
- qwen--qwen3.8-flash@v2/bilingual: no reel line in the answer
- qwen--qwen3.8-flash@v2/error: no reel line in the answer
- qwen--qwen3.8-flash@v20/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v20/login: line 3: text "label" is at 100,30, far from "btn" (line 2); in= children use reel coordinates, so did you mean 320,180 (100,30 from its top-left corner)?
- qwen--qwen3.8-flash@v3/ohm: line 168: voice starts at 6.50s while line 167 speaks until 7.07s; move it to 7.3s or later (or write say +0.2s)
- qwen--qwen3.8-flash@v4/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v4/request: line 68: voice starts at 3.90s while line 67 speaks until 4.69s; move it to 4.9s or later (or write say +0.2s)
- qwen--qwen3.8-flash@v5/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v5/request: line 41: voice starts at 6.00s while line 40 speaks until 6.85s; move it to 7.1s or later (or write say +0.2s)
- qwen--qwen3.8-flash@v6/bars: no reel line in the answer
- qwen--qwen3.8-flash@v6/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v6/steps: line 4: text "num1" covers text "s1" (line 6) at 0.91s; both show at once; hide one first or move it
- qwen--qwen3.8-flash@v7/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v7/request: line 41: voice starts at 4.80s while line 40 speaks until 5.44s; move it to 5.6s or later (or write say +0.2s)
- qwen--qwen3.8-flash@v7/steps: line 34: voice starts at 2.10s while line 33 speaks until 2.98s; move it to 3.2s or later (or write say +0.2s)
- qwen--qwen3.8-flash@v8/ohm: line 26: fade needs an id and a time, e.g. fade box 0s..0.5s
- qwen--qwen3.8-flash@v8/steps: no reel line in the answer
- qwen--qwen3.8-flash@v9/ohm: no reel line in the answer
- qwen--qwen3.8-flash@v9/steps: line 31: voice starts at 1.50s while line 30 speaks until 2.68s; move it to 2.9s or later (or write say +0.2s)
- qwen--qwen3.8-flash@v9/error: line 3: icon "err" covers text "msg" (line 4) at 1.31s; text is centred on x: anchor=start after the icon, or move one
- long: anthropic--claude-haiku-5.5@v13/lyric: line 33: duplicate id "sun": line 2 already has it; give each shape its own id, e.g. sun2
- long: anthropic--claude-opus-5.5/launch: line 42: voice starts at 3.90s while line 41 speaks until 4.55s; move it to 4.8s or later (or write say +0.2s) (in part "problem", which starts at 0s)
- long: anthropic--claude-sonnet-5.5/launch: line 42: voice starts at 4.40s while line 41 speaks until 5.26s; move it to 5.5s or later (or write say +0.2s) (in part "problem", which starts at 0s)
- long: anthropic--claude-sonnet-5.5/lyric: line 8: "mug" is never visible: it has op=0 and nothing fades it in; remove op= or add a fade
- long: google--gemini-3.8-flash/photosynthesis: line 110: text "wt1" covers text "wt2" (line 111) at 17.81s; both show at once; hide one first or move it (in part "roots", which starts at 10s)
- long: google--gemini-3.8-flash/sales: line 41: voice starts at 5.80s while line 40 speaks until 7.45s; move it to 7.7s or later (or write say +0.2s) (in part "bars", which starts at 0s)
- long: google--gemini-3.8-flash@v13/coffee: line 30: unknown icon "zap" (check x plus minus arrow-right arrow-left arrow-up arrow-down play pause user phone laptop server cloud database lock key mail chat bell star heart home gear search clock chart battery wifi bolt file folder code cpu globe sun moon camera cart flag pin warning info)
- long: google--gemini-3.8-flash@v13/photosynthesis: line 9: expected an x,y pair, e.g. 120,80, got "320"
- long: google--gemini-3.8-flash@v13/launch: line 66: voice starts at 6.30s while line 34 speaks until 8.57s; move it to 8.8s or later (or write say +0.2s) (in part "showcase", which starts at 6s)
- long: google--gemini-3.8-flash@v13/sales: line 40: trend= is for bars charts (a line chart is its own trend)
- long: google--gemini-3.8-flash@v13/tutorial: line 61: text "l1_h" covers text "l1_t" (line 62) at 33s; both show at once; hide one first or move it (in part "step4", which starts at 30s)
- long: google--gemini-3.8-flash@v20/photosynthesis: line 98: text "co2_at" covers text "co2_bt" (line 100) at 26s; both show at once; hide one first or move it (in part "co2", which starts at 22s)
- long: google--gemini-3.8-flash@v20/launch: line 33: unknown icon "edit" (check x plus minus arrow-right arrow-left arrow-up arrow-down play pause user phone laptop server cloud database lock key mail chat bell star heart home gear search clock chart battery wifi bolt file folder code cpu globe sun moon camera cart flag pin warning info)
- long: google--gemini-3.8-flash@v20/lyric: line 22: use one of repeat=, swing= or steps= (swing=4 goes there and back twice, steps=4 adds up four times)
- long: google--gemini-3.8-flash@v20/tutorial: line 70: text "p4_h1" covers text "p4_tag" (line 71) at 33s; both show at once; hide one first or move it (in part "log", which starts at 30s)
- long: openai--gpt-6.2-sol@v13/launch: line 44: unknown icon "tag" (check x plus minus arrow-right arrow-left arrow-up arrow-down play pause user phone laptop server cloud database lock key mail chat bell star heart home gear search clock chart battery wifi bolt file folder code cpu globe sun moon camera cart flag pin warning info)
- long: openai--gpt-6.2-sol@v20/launch: line 53: unknown icon "zap" (check x plus minus arrow-right arrow-left arrow-up arrow-down play pause user phone laptop server cloud database lock key mail chat bell star heart home gear search clock chart battery wifi bolt file folder code cpu globe sun moon camera cart flag pin warning info)
- long: openai--gpt-6.2-sol@v20/tutorial: line 12: code "cmd" covers text "result" (line 14) at 4.21s; both show at once; hide one first or move it (in part "edit", which starts at 0s)
- long: qwen--qwen3.8-flash/photosynthesis: line 7: expected an x,y pair, e.g. 120,80, got "34x17"
- long: qwen--qwen3.8-flash/launch: no reel line in the answer
- long: qwen--qwen3.8-flash/sales: no reel line in the answer
- long: qwen--qwen3.8-flash/lyric: no reel line in the answer
- long: qwen--qwen3.8-flash/tutorial: no reel line in the answer
- long: qwen--qwen3.8-flash@v13/coffee: no reel line in the answer
- long: qwen--qwen3.8-flash@v13/photosynthesis: no reel line in the answer
- long: qwen--qwen3.8-flash@v13/sales: no reel line in the answer
- long: qwen--qwen3.8-flash@v13/lyric: no reel line in the answer
- long: qwen--qwen3.8-flash@v20/coffee: no reel line in the answer
- long: qwen--qwen3.8-flash@v20/photosynthesis: no reel line in the answer
- long: qwen--qwen3.8-flash@v20/sales: no reel line in the answer
- long: qwen--qwen3.8-flash@v20/lyric: no reel line in the answer
