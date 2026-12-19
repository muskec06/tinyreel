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
