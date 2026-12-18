# Agent loop eval

Models drive the tinyreel MCP server through OpenRouter tool calling (temperature 0, up to 12 turns), once with build/check/guide only and once also with `tinyreel_still`, which returns a frame as an image. Briefs: bars, timeline, request from evals/prompts.jsonl. "Warnings left" counts warnings in the last successful build. Regenerate: `node tools/agent-eval.mjs --write`.

## Phase 7 runs (evals/agent/)

| model | tools | runs | built | warnings left (mean) | turns (mean) | frames looked at | cost (mean) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic/claude-haiku-5.5 | build only | 3 | 3 | 0.00 | 4.0 | 0 | $0.0031 |
| anthropic/claude-haiku-5.5 | with still | 3 | 3 | 0.00 | 6.0 | 16 | $0.0070 |
| google/gemini-3.8-flash | build only | 3 | 3 | 0.00 | 10.3 | 0 | $0.0689 |
| google/gemini-3.8-flash | with still | 3 | 3 | 0.33 | 12.0 | 11 | $0.0862 |
| openai/gpt-6.2-sol | build only | 3 | 3 | 0.00 | 3.0 | 0 | $0.0146 |
| openai/gpt-6.2-sol | with still | 3 | 3 | 0.00 | 6.0 | 12 | $0.0391 |

With `tinyreel_still`, Claude Haiku 5.5 and GPT-6.2 Sol looked at frames in every run and rebuilt after looking in 5 of 6 (builds 6 → 14 across the six runs); runs cost about 2.3–2.7× more. Gemini 3.8 Flash rebuilds until the turn limit either way. Every run ended with a built file. Whether the frames made the videos better is not scored here.

## Phase 9 runs with a judge (evals/agent-v2/)

Same setup; each run keeps its last built scene, and tools/agent-judge.mjs scores two frames of it.

| model | tools | runs | built | warnings left (mean) | turns (mean) | frames looked at | cost (mean) | judge score (1–5, mean) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic/claude-haiku-5.5 | build only | 3 | 3 | 0.00 | 4.0 | 0 | $0.0026 | 3.89 |
| anthropic/claude-haiku-5.5 | with still | 3 | 3 | 0.00 | 4.7 | 8 | $0.0044 | 4.33 |
| google/gemini-3.8-flash | build only | 3 | 3 | 0.00 | 9.3 | 0 | $0.0703 | 4.11 |
| google/gemini-3.8-flash | with still | 3 | 3 | 0.00 | 12.0 | 6 | $0.0907 | 3.78 |
| openai/gpt-6.2-sol | build only | 3 | 3 | 0.00 | 3.0 | 0 | $0.0160 | 2.67 |
| openai/gpt-6.2-sol | with still | 3 | 3 | 0.00 | 6.0 | 12 | $0.0389 | 4.56 |

Judge: Claude Sonnet 5.5 (not one of the three agents), temperature 0, rubric in tools/agent-judge.mjs (layout, text, brief; 1–5 each), two frames per run (poster and 80 %). Runs $0.67, judging $0.05.

With frames the mean score rose from 3.56 to 4.22 (layout 3.44 → 4.22, text 3.33 → 4.22, brief 3.89 → 4.22). The gain is GPT-6.2 Sol (2.67 → 4.56) and Claude Haiku 5.5 (3.89 → 4.33). Without frames GPT wrote titles like `text title 64,62 "…"` in all three runs: `text` is centred on x by default, so the title ran off the left edge; with frames it saw this and fixed it every time. Gemini 3.8 Flash scored lower with frames (4.11 → 3.78): one timeline run hit the turn limit with both judged frames empty. Three runs per cell and one judge: a direction, not a precise number.

## Phase 11 runs after the frame checks (evals/agent-v3/)

Same setup and judge, with the compiler of phase 11 (cut-off titles anchored, empty posters warned, late voices lengthen the reel).

| model | tools | runs | built | warnings left (mean) | turns (mean) | frames looked at | cost (mean) | judge score (1–5, mean) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic/claude-haiku-5.5 | build only | 3 | 3 | 0.00 | 3.7 | 0 | $0.0026 | 4.56 |
| anthropic/claude-haiku-5.5 | with still | 3 | 3 | 0.00 | 5.0 | 8 | $0.0045 | 4.00 |
| google/gemini-3.8-flash | build only | 3 | 2 | 0.00 | 9.3 | 0 | $0.0501 | 4.33 |
| google/gemini-3.8-flash | with still | 3 | 3 | 0.00 | 12.0 | 10 | $0.0795 | 3.55 |
| openai/gpt-6.2-sol | build only | 3 | 3 | 0.00 | 3.3 | 0 | $0.0186 | 4.22 |
| openai/gpt-6.2-sol | with still | 3 | 3 | 0.00 | 6.0 | 8 | $0.0464 | 4.56 |

Runs $0.61, judging $0.05. One Gemini build-only run never built (12 turns, no successful build) and is not judged.

Build-only runs now score 4.38 against 4.04 with frames (phase 9: 3.56 and 4.22). That gap is mostly run-to-run variation: this time GPT-6.2 Sol did not place its titles at a margin, so the compiler's anchor fix did not fire in any run; voices were moved or the reel lengthened in two GPT runs. With three runs per cell, read the table as a direction.

The cleaner test of the compiler alone: phase 9's three GPT-6.2 Sol build-only scenes (judged 2.67 each, titles cut off) compiled with today's compiler and judged again with the same judge: 4.67, 5 and 4, mean 4.56, the same as GPT with frames in phase 9 (4.56), with no extra turns ($0.01).

## Phase 14 runs on voice-heavy briefs (evals/agent-v4/)

Build only, briefs request, steps and timeline; each run records the voice overlaps of every build (warnings now list every voice's real times and suggest `say +0.2s`).

| model | tools | runs | built | warnings left (mean) | turns (mean) | frames looked at | cost (mean) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic/claude-haiku-5.5 | build only | 3 | 3 | 0.00 | 4.3 | 0 | $0.0034 |
| google/gemini-3.8-flash | build only | 3 | 3 | 0.00 | 9.3 | 0 | $0.0632 |
| openai/gpt-6.2-sol | build only | 3 | 3 | 0.00 | 3.0 | 0 | $0.0153 |

Nine runs, $0.25. Every run ended with a built scene and no warnings. Two runs had voice overlaps in their first build, both on the timeline brief (Claude Haiku 5.5 and Gemini 3.8 Flash, 2 overlaps each); both fixed them in one rebuild by moving the start times the warning named, not with `say +`. Gemini 3.8 Flash wrote `say +` in its first build of the request brief (2 lines), after reading the guide. Baseline (phase 11, same briefs where they exist): Haiku's timeline run also needed 2 builds. With so few overlaps in agent runs, the voice times line and the `say +` hint show no measurable change in builds; the overlap warning was already enough to fix them in one step.

## Phase 20 runs on briefs with covered words (evals/agent-v5/)

Build only, briefs compare, login and steps; each run records the covered-text warnings of every build (D-053).

| model | tools | runs | built | warnings left (mean) | turns (mean) | frames looked at | cost (mean) | judge score (1–5, mean) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic/claude-haiku-5.5 | build only | 3 | 3 | 0.00 | 4.0 | 0 | $0.0028 | 3.78 |
| google/gemini-3.8-flash | build only | 3 | 3 | 0.00 | 9.0 | 0 | $0.0598 | 3.44 |
| openai/gpt-6.2-sol | build only | 3 | 3 | 0.00 | 4.0 | 0 | $0.0251 | 4.22 |

| model | brief | builds | covered texts per build | warnings left |
| --- | --- | ---: | --- | ---: |
| anthropic/claude-haiku-5.5 | compare | 1 | 0 | 0 |
| anthropic/claude-haiku-5.5 | login | 1 | 0 | 0 |
| anthropic/claude-haiku-5.5 | steps | 1 | 0 | 0 |
| google/gemini-3.8-flash | compare | 2 | 0 → 0 | 0 |
| google/gemini-3.8-flash | login | 7 | 0 → 0 → 0 → 0 → 1 → 0 → 0 | 0 |
| google/gemini-3.8-flash | steps | 2 | 0 → 0 | 0 |
| openai/gpt-6.2-sol | compare | 2 | 0 → 0 | 0 |
| openai/gpt-6.2-sol | login | 2 | 1 → 0 | 0 |
| openai/gpt-6.2-sol | steps | 2 | 0 → 0 | 0 |

Phase 20 (2026-12-17): nine build-only runs on the briefs where covered words were most common in one-pass answers (compare, login, steps), the three models of evals/agent-v4, $0.29 for the runs and $0.03 for the judge (tools/agent-judge.mjs).
- All nine ended without warnings. Only two first builds or later builds had a covered text (GPT-6.2 Sol login, first build; Gemini 3.8 Flash login, fifth build), and both were gone in the next build. GPT-6.2 Sol's fix put the check icon beside "Welcome back" (looked at in a still).
- The judge found what no warning shows: Gemini 3.8 Flash's login run built seven times and ended with only a blank blue button (judge 1.33): no label, no card, no toast. It reached zero warnings by losing the scene. The other eight score 3.33–4.67.
- So the warning is fixed in one step when it fires, and in these briefs agents rarely make the mistake at all (2 of 20 builds); one-pass answers make it more (compare 7 of the 17 sampled mistakes in phase 19).

## Phase 21 runs that keep every build (evals/agent-v6/)

Build only, six briefs; each run keeps the scene of every successful build and what it holds.

| model | tools | runs | built | warnings left (mean) | turns (mean) | frames looked at | cost (mean) | judge score (1–5, mean) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic/claude-haiku-5.5 | build only | 6 | 6 | 0.00 | 3.8 | 0 | $0.0030 | 4.16 |
| google/gemini-3.8-flash | build only | 6 | 6 | 0.00 | 10.2 | 0 | $0.0647 | 3.78 |
| openai/gpt-6.2-sol | build only | 6 | 6 | 0.00 | 3.8 | 0 | $0.0229 | 4.28 |

| model | brief | builds | shapes / voices / text characters per build | judge |
| --- | --- | ---: | --- | ---: |
| anthropic/claude-haiku-5.5 | compare | 1 | 11/1/120 | 5 |
| anthropic/claude-haiku-5.5 | error | 1 | 4/1/24 | 4.33 |
| anthropic/claude-haiku-5.5 | login | 1 | 5/1/18 | 3.33 |
| anthropic/claude-haiku-5.5 | progress | 1 | 14/0/42 | 3.67 |
| anthropic/claude-haiku-5.5 | request | 1 | 18/3/41 | 4.33 |
| anthropic/claude-haiku-5.5 | steps | 2 | 12/3/46 → 12/3/46 | 4.33 |
| google/gemini-3.8-flash | compare | 2 | 28/2/234 → 28/2/234 | 4.33 |
| google/gemini-3.8-flash | error | 2 | 2/1/18 → 4/1/32 | 4 |
| google/gemini-3.8-flash | login | 4 | 11/2/42 → 11/2/42 → 1/0/0 → 2/0/0 | 2 |
| google/gemini-3.8-flash | progress | 3 | 2/0/0 → 4/0/9 → 7/0/15 | 4.33 |
| google/gemini-3.8-flash | request | 2 | 9/3/20 → 9/3/18 | 3.67 |
| google/gemini-3.8-flash | steps | 3 | 3/1/1 → 26/3/147 → 26/3/147 | 4.33 |
| openai/gpt-6.2-sol | compare | 2 | 15/2/116 → 15/2/116 | 4.33 |
| openai/gpt-6.2-sol | error | 2 | 8/1/41 → 8/1/41 | 4.67 |
| openai/gpt-6.2-sol | login | 2 | 19/0/83 → 19/0/83 | 3.33 |
| openai/gpt-6.2-sol | progress | 1 | 25/0/71 | 4.67 |
| openai/gpt-6.2-sol | request | 2 | 20/4/55 → 20/4/55 | 5 |
| openai/gpt-6.2-sol | steps | 2 | 18/0/182 → 18/0/182 | 3.67 |

Phase 21 (2026-12-17): 18 build-only runs (six briefs, three models), $0.42 with the judge's $0.05. Every run keeps the scene of each successful build.
- All 18 ended without warnings. 12 rebuilt at least once; in 11 of them the scene kept or grew what it held.
- One large drop: Gemini 3.8 Flash on login went 11 shapes, 2 voices, 42 characters of text → 1 shape, 0 voices, 0 characters at its third build, and ended there (judge 2). The scenes show why: it built a three-line scene with only the ripple to test one effect, then a four-line one, and ran out of its 12 turns. Its phase-20 run on the same brief ended the same way (a blank button, judge 1.33). Two runs, one model, one brief: debugging by replacing the scene with a small test, and no step that says "now build the whole scene again".
- Two other runs grew from a small first scene (Gemini progress 2 → 7 shapes, steps 3 → 26): a test first, then the scene. Small scenes are a way of working, not a mistake; finishing on one is.

v6b (phase-21/02, $0.08): the MCP build result now names a rebuild that drops most of the scene. Gemini 3.8 Flash on login again built small test scenes (4 → 2 → 3 shapes), got the note, then built the whole scene (23 shapes, 1 voice, 101 characters) and ended there without warnings. Re-runs of progress and steps stopped when the OpenRouter credit ran out; their partial files were not kept, and the run was not judged. One run: the note did what it says, not a measured rate.

Replay (phase-22/01, `node tools/note-replay.mjs`, no spend): the 19 runs that keep every build, put through `dropped()`. The note fires in 2: v6 login at build 3 (11 → 1 shapes; the run ended small) and v6b login at build 2 (4 → 2; given the note, the run grew to 23). It never fires in the other 17, including the two that start with a small test and grow (progress 2 → 4 → 7, steps 3 → 26), and no run ends small without it. Nothing to tune.

v6b complete (phase-23/01, $0.16 for the two re-runs and $0.008 for the judge): Gemini 3.8 Flash on login, progress and steps, with the drop note. All three end on their whole scene without warnings (23, 11 and 31 shapes). The note fired in login (4 → 2) and steps (6 → 0 shapes: two voice-only tests), and both grew afterwards; progress never shrank. Judge: login 3.67 (v6: 2), steps 4, progress 2.67. The judge's complaint on progress was a compiler fault, not the agent's: `show pct100 5s` in a 5 s reel put two keyframes at 100 %, so the browser faded "100%" in over the whole reel, under every other number. Fixed in the same step: keyframes stop at the reel's end, and a show at the end is a warning.

## Phase 88 runs with file tools, building by path (evals/agent-v7/)

The phase-21 briefs and models, build only, plus `write_file` and `edit_file` on a fresh folder; the brief adds: keep the scene in a .reel, change it with edit_file, build with `tinyreel_build {file}`. "Scene tokens written" counts (o200k_base) the scene text the model put in tool arguments: whole scenes in `reel`, or the file it wrote and the old and new text of its edits; for v6 only the builds that succeeded were kept, so its count is a floor. Rebuilds are the builds after a run's first.

| model | runs | built clean (no warnings left) | turns (mean) | builds (mean) | scene tokens written per run (mean) | rebuilds by path / by text | model output tokens per run (mean) | cost (mean) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic/claude-haiku-5.5, whole scene (v6) | 6 | 6 | 3.8 | 1.2 | 538 | 0 / 1 | – | $0.0030 |
| anthropic/claude-haiku-5.5, by path (v7) | 6 | 6 | 5.2 | 2.0 | 513 | 6 / 0 | 2580 | $0.0034 |
| google/gemini-3.8-flash, whole scene (v6) | 6 | 6 | 10.2 | 2.7 | 1163 | 0 / 10 | – | $0.0647 |
| google/gemini-3.8-flash, by path (v7) | 6 | 6 | 11.5 | 2.7 | 1637 | 10 / 0 | 10042 | $0.0677 |
| openai/gpt-6.2-sol, whole scene (v6) | 6 | 6 | 3.8 | 1.8 | 1247 | 0 / 5 | – | $0.0229 |
| openai/gpt-6.2-sol, by path (v7) | 6 | 6 | 7.7 | 1.8 | 998 | 5 / 0 | 1280 | $0.0241 |

### Notes (phase 88)

Run on 2026-12-18 (phase-88/01): the six phase-21 briefs, the three phase-21 models, build only, temperature 0, with `write_file`, `edit_file` and `tinyreel_build {file}`; $0.57 in all (one Haiku run cut off by the network was run again).

- Every model did as asked: all 39 builds went by path, none sent the scene as text. All 18 runs built clean, as in v6.
- Haiku and GPT changed scenes with small edits (38–120 tokens each, a line or two). GPT wrote 20 % fewer scene tokens a run (1,247 → 998); Haiku 5 % (538 → 513), though it also rebuilt more (12 builds against 7).
- Gemini mostly rewrote the whole file with `write_file` instead of `edit_file`, and wrote 41 % more scene tokens a run (1,163 → 1,637).
- A by-path rebuild is two calls (edit, build), not one: turns went up for every model (Haiku 3.8 → 5.2, GPT 3.8 → 7.7, Gemini 10.2 → 11.5), and with each turn the model reads the whole conversation again, so cost per run rose 5–13 %.
- So the scene tokens a path saves (bench/MCP-FILE.md estimated 22 %) are smaller than what the extra turns cost on scenes this short (500–1,700 tokens). `file` stays as an option for agents that already keep files (D-084); `reel` stays first.

## Phase 89 runs that change the scene with edits in the build (evals/agent-v8/)

The phase-21 briefs and models, build only; the brief adds: to change the scene after the first build, call `tinyreel_build` with the same name and `edits` ({old, new}). Same counting as phase 88; "rebuilds by text" are builds after the first that sent the whole scene again.

| model | runs | built clean (no warnings left) | turns (mean) | builds (mean) | rebuilds by edits / by text | scene tokens written per run (mean) | model output tokens per run (mean) | cost (mean) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic/claude-haiku-5.5, whole scene (v6) | 6 | 6 | 3.8 | 1.2 | – | 538 | – | $0.0030 |
| anthropic/claude-haiku-5.5, file tools (v7) | 6 | 6 | 5.2 | 2.0 | – | 513 | 2580 | $0.0034 |
| anthropic/claude-haiku-5.5, edits (v8) | 6 | 6 | 4.3 | 2.2 | 7 / 0 | 580 | 2428 | $0.0029 |
| google/gemini-3.8-flash, whole scene (v6) | 6 | 6 | 10.2 | 2.7 | – | 1163 | – | $0.0647 |
| google/gemini-3.8-flash, file tools (v7) | 6 | 6 | 11.5 | 2.7 | – | 1637 | 10042 | $0.0677 |
| google/gemini-3.8-flash, edits (v8) | 6 | 6 | 6.5 | 2.5 | 9 / 0 | 1825 | 7213 | $0.0434 |
| openai/gpt-6.2-sol, whole scene (v6) | 6 | 6 | 3.8 | 1.8 | – | 1247 | – | $0.0229 |
| openai/gpt-6.2-sol, file tools (v7) | 6 | 6 | 7.7 | 1.8 | – | 998 | 1280 | $0.0241 |
| openai/gpt-6.2-sol, edits (v8) | 6 | 6 | 3.8 | 1.8 | 5 / 0 | 926 | 1165 | $0.0214 |

### Notes (phase 89)

Run on 2026-12-18 (phase-89/02): the six phase-21 briefs and models, build only, temperature 0; the brief adds that a change after the first build goes as `tinyreel_build {name, edits}`. $0.41 in all.

- All 18 runs built clean (as in v6 and v7). Every rebuild went by edits: 21 by edits, 0 by text (GPT's progress run needed no rebuild).
- Cost per run fell for every model against v6: Haiku $0.0030 → $0.0029, GPT $0.0229 → $0.0214, Gemini $0.0647 → $0.0434. Gemini took 6.5 turns, from 10.2 (v6) and 11.5 (v7 with file tools); GPT 3.8 as before; Haiku 4.3, from 3.8.
- Told about edits, Haiku and GPT rebuilt once in nearly every run (Haiku 2.2 builds a run, from 1.2), so their scene tokens did not fall much; what an edit sends is small (median 60 tokens; a few rewrote a whole block, up to 661).
- Unlike file tools (v7), edits cost no extra turn: the change and the build are one call. AGENTS.md and the build tool's description now lead with `edits` (D-085).
