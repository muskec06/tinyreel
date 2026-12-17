# tinyreel — project plan

Grep the section you need; do not read top to bottom.

## 1. Goal
The most token-efficient way for an AI model to make a short narrated video, kept as one
editable, diffable text file (SVG). Public showcase for the owner: stars, talks, consulting.

## 2. Audience
- AI agents and their users who need explainers, product demos, data stories, jingles.
- Developers who want video in git: reviewable diffs, CI-built media, no binary assets.

## 3. Pillars
1. Few tokens: a scene in ~600 tokens; guide under 1,300 tokens.
2. One file: picture, motion, subtitles, sound and player in one SVG that opens anywhere.
3. Editable sound: codeaudio (spec/CODEAUDIO.md), decoded identically in Node and browsers.
4. Honest numbers: every claim reproducible by a script.

## 4. Scenario backlog (rated by showcase value and effort)
| scenario | value | effort | phase |
|---|---|---|---|
| Better voice (neural local TTS) | high | mid | 1 |
| Encoder quality presets + transient handling | mid | mid | 2 |
| Showcase: banner, code→video split, codec explainers, MP4/WebP on Pages | very high | mid | 1 |
| Launch kit (HN / Reddit / LinkedIn texts, social image) | high | low | 1 |
| Multilingual: voice + subtitles per language | high | mid | 2 |
| Code typing / terminal scenes (`type` command) | high | low | 1 |
| Icons and small images | mid | mid | 2 |
| LLM eval: models write scenes from prompts (errors, tokens) | high | mid | 2 |
| MCP server: `tinyreel_build` tool for Claude and others | high | mid | 3 |
| 3D shots via tinythree | mid | high | 3 |
| Music: chords, drums, simple mixer | mid | mid | 3 |

## 5. Phases
- Phase 0 — Foundation (done): compiler, codec, player, CLI, renderer, 5 scenes, playground, CI.
- Phase 1 — Showcase (Qwen-SVG-level presentation): 01 neural voice · 02 `type` + code panels (code → video split scenes) · 03 media pipeline on Pages (MP4, WebP, posters) · 04 codec explainer animations made with tinyreel · 05 animated banner + README showcase, CITATION.cff · 06 gate: launch kit, v0.2.0.
- Phase 2 — Scenarios: 01 encoder presets + quality metric · 02 multilingual voice and subtitles · 03 icons and images · 04 LLM eval harness · 05 gate.
- Phase 3 — Integrations (done): 01 prompt timing hint + re-eval · 02 MCP server · 03 3D shots (tinythree) · 04 music upgrades · 05 gate.
- Phase 4 — Reach (done): 01 errors weaker models make · 02 npm package (ready; publish moved to 5/04) · 03 playground languages + 3D · 04 crisper drums · 05 gate.
- Phase 5 — Longer videos (done; 04 release waits for the owner, last): 01 parts (relative times) · 02 chart shape · 03 word highlight in subtitles · 04 release (owner, last) · 05 gate.
- Phase 6 — Agent loop (done): 01 MCP still (the agent looks) · 02 part transitions · 03 visual checks in CI · 04 long-video eval, wider · 05 gate.
- Phase 7 — Fewer round trips (done): 01 small voice overlaps fixed by the compiler · 02 playground shows the new language · 03 MCP render MP4 · 04 agent loop eval · 05 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 8 — Even fewer tokens (done): 01 one motion line for many shapes (stagger) · 02 time pill clears subtitles · 03 eval v5 · 04 language reference page · 05 gate.
- Phase 9 — Share and check (done): 01 playground share links (scene in the URL) · 02 wildcard ids, only if they save ≥ 1 % · 03 do frames make better agent videos (judge, $1 cap) · 04 playground marks problems on their lines · 05 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 10 — Catch what frames catch (done): 01 warn when text runs off the frame · 02 warn when the poster frame is empty · 03 re-score saved answers (no spend) · 04 package check for the owner's release · 05 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 11 — Voices that fit (done): 01 a voice past the end lengthens the reel · 02 bigger overlaps only if the data says so · 03 agent runs judged again (cap $1) · 04 warning counts as a checked table · 05 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 12 — Fewer warnings left (done): 01 several colors on one shape · 02 a poster picked when none is given (02b show/hide as a state) · 03 voice timings in build results (03b op=0 with a fade-in) · 04 eval v6 (cap $1) · 05 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 13 — Silent mistakes (done): 01 a shape that is never seen is a warning (fade/show/hide as one timeline) · 02 `say +0.3s` after the voice before · 03 eval v7 (cap $1) · 04 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 14 — Fixes in the loop (done): 01 agents fixing voice overlaps (cap $1) · 02 a voice lane in the playground · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 15 — Show what models make (done): 01 a page of real one-pass answers as stills with playground links · 02 README claims check · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 16 — Edits, measured (done): 01 edit eval: saved reels + change requests, one pass, how many lines change and does the change land (cap $1) · 02 edit results in README and a page of before/after stills · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 17 — Edits that follow through (done): 01 a frame judge on the 48 edits: what else should have moved with the change (cap $1) · 02 a language or prompt fix only if one cause covers most misses · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 18 — Today's prompt, measured (done): 01 eval v8 with the trimmed prompt (cap $1) · 02 docs/MODELS.md and README on the newest run · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 19 — Shapes on top of words (done): 01 count icons and text that cover other text in saved answers (geometry, no spend) · 02 a warning, only if it is right on the examples and most of what it finds · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 20 — Covered words, fixed (done): 01 agent runs on the briefs where it happens most (compare, login, steps), build only (cap $0.5) · 02 a prompt hint only if one-pass answers keep doing it and it fits under 1,300 tokens (cap $0.5) · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 21 — Agents that keep the scene (done): 01 agent runs that keep every build, counting what each rebuild removes (cap $0.5) · 02 the build result names what a rebuild dropped, only if 01 finds it in more than one run · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 22 — The note, checked offline (done): 01 replay every saved agent build (v5, v6, v6b) through `dropped()`: when it fires, and whether a test scene that grew afterwards would have got it (no spend) · 02 change the threshold only if it fires where the scene then grew, or misses a run that ended small · 03 gate. (Release, phase-5/04, stays with the owner and last; live evals wait for OpenRouter credit.)
- Phase 23 — The note, live (done): 01 re-run Gemini 3.8 Flash on progress and steps with the note, build only, judged (cap $0.3; waits for the owner to add OpenRouter credit) · 02 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 24 — Numbers that count (done): 01 count saved answers that fake a counting number with stacked texts swapped by show/hide or fades, and their tokens (no spend) · 02 a `count` motion (a text counts from a to b over a span) only if it would save at least 1 % of answer tokens or fix a visible fault, with a prompt row under 1,300 tokens and a test · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 25 — Counting, measured (done): 01 eval v10 of the four models with today's prompt (cap $0.6): clean answers against v9, answers that use `count`, faked counters left · 02 a warning for two texts at one place that show at once (stacked numbers, D-053 leaves them out), only if it is right on the saved answers · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 26 — Voices that wait their turn (done): 01 voice overlaps in saved answers: how far, absolute or `+` times, timed to motions or not, which models (no spend) · 02 one fix (prompt example, compiler chaining or a clearer warning) only if one rule covers most and keeps motions in step; eval run only if the prompt changes (cap $0.5) · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 27 — Countdowns in one line (done): 01 what countdown answers do to each digit (pop-in scale, colour, sound) and their tokens (no spend) · 02 `count … pop` (each new value pops in) only if most countdowns pop each digit, prompt under 1,300 tokens, eval v12 (cap $0.5) · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 28 — Icons beside words (done): 01 among covered-text warnings, the icons left of a centred text: would `anchor=start` just after the icon clear it, stay in frame and its box, and cover nothing new (no spend) · 02 the compiler does that with a note (as D-040 does for titles), only if it is right in most and the stills agree · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 29 — What still covers text (done): 01 sort the covers-text answers left (bench/WARNINGS.md) by cause: text on text (same place, different times or not), icon on a start/end-anchored text, text on an icon, label on a moving shape; count each and look at stills (no spend) · 02 the largest group gets a compiler fix with a note, only if it is right in most and the stills agree; otherwise a clearer warning · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 30 — A fresh look (done): 01 eval v13, the v11 prompt with today's compiler on the four models (cap $0.60): a second sample of one prompt, so the ±3 noise is measured, not guessed · 02 sort v13's warnings and failures by cause; fix the top one in the compiler only if right in most (with a note), else write it down · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 31 — A countdown in the gallery (done): 01 examples/countdown.reel, a short launch countdown with `count … pop`, a voice chain with `say +`, a sound on each beat; stills, bench row, README gallery table where examples are listed · 02 AGENTS.md and the playground examples show it where they list examples · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 32 — Room to answer (done): 01 tools/eval.mjs `--think N` sends OpenRouter `reasoning: {max_tokens: N}`; rerun only Qwen 3.8 Flash on the 20 briefs with the v11 prompt (`--tag v13b`, cap $0.15) and count empty answers · 02 if the cap removes them without hurting clean answers, make it the default for live runs (DECISIONS) and note it in bench/EVAL.md; else write down that it is the model · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 33 — Launch texts that stay true (done): 01 tools/readme-numbers.mjs also checks docs/launch/*.md for the numbers it checks in the README (bench totals and ratio, prompt and player size, clean answers, spend), fix the stale ones · 02 the posts name what is new since they were written (one-line counters, the countdown example) only where a line fits; phase-5/04 lists them · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 34 — Long videos today (done): 01 the six long briefs (evals/prompts-long.jsonl) on the four rerun models with today's prompt (`--set long --tag v13`, cap $0.60), then `node tools/eval.mjs --write` · 02 sort their warnings and failures by cause; the top cause gets a compiler fix with a note only if right in most, else evals/NOTES.md says why it stays · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 35 — One round of repair (done): 01 tools/repair-eval.mjs: every v13 answer (short and long sets, four models) that fails or warns is sent back to the same model once, with its scene and the compiler messages; count valid and clean after (cap $0.40) · 02 the number into README and the launch posts through readme-numbers, evals/NOTES.md · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 36 — Warnings that say where (done): 01 baseline: send 12 saved covered-text answers (four models, newest runs first) back once with today's message (tools/repair-eval.mjs, a `--covers` mode, cap $0.15); count where the covers warning is gone and nothing new appears · 02 the warning adds a place: the nearest free y (or x) for the covered text inside the frame and its parent, written as a ready line (`text … 320,214`); same 12 again; keep the new message only if more are fixed · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 37 — Write, check, fix (done): 01 readme-numbers works out the loop for v13 short answers: clean after one pass, clean after one repair (bench/REPAIR.md answers), empty answers apart; one README line and one Show HN line, checked · 02 docs/MODELS.md moves to v13 and marks each answer that one repair made clean, with its repaired still · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 38 — Readable without eyes (done): 01 the compiled SVG gets `role="img"`, a `<title>` (reel `title="…"`, else the first text that shows) and a `<desc>` with the voice script in order, deterministic, in every language build · 02 the player: focusable, Space or Enter plays and pauses, arrow keys seek, the button has an accessible name; a test drives it in headless Chrome · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 39 — Calm by request (done): 01 preview SVGs (the silent loops, `*.preview.svg`, README banner) hold the poster frame under `prefers-reduced-motion: reduce`; the full player never autoplays, so it is unchanged · 02 tools/svg-check.mjs fails a gallery SVG without `role`, title, or a description when it has a voice, and a preview without the reduced-motion rule · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 40 — Captions travel (done): 01 `tinyreel vtt <in.svg> [-o out.vtt]`: the compiled subtitles (`data-t` spans and their text) as WebVTT, so cues follow the real voice length · 02 tools/render.mjs writes `<name>.vtt` beside every MP4 that has subtitles; AGENTS.md step 6 names it; tests · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 41 — Agents hand over captions (done): 01 bin/tinyreel-mcp.js `tinyreel_render` returns the .vtt path when one was written, `tinyreel_build` names the SVG title (so an agent sees what a screen reader will say); test/mcp.test.js · 02 tools/mcp-demo.mjs or docs mention it where the MCP tools are listed · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 42 — Captions in the playground (done): 01 playground: a "Download captions (.vtt)" button beside Download SVG, from `toVtt` on the built SVG, hidden when the scene has no subtitles · 02 tools/playground-still.mjs (or a headless check) loads the playground, builds an example and reads the button state; README playground line · 03 gate. (Release, phase-5/04, stays with the owner and last.)
- Phase 43 — A clean video for platforms: 01 `tools/render.mjs --no-subs` hides the drawn subtitles in the MP4 and still writes the .vtt · 02 MCP `tinyreel_render` takes `subs: false`; AGENTS.md and README say when to use it · 03 gate. (Release, phase-5/04, stays with the owner and last.)
