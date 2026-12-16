# Changelog

## Unreleased
- Agent eval v3 (evals/agent-v3, bench/AGENT.md): build-only 4.38, with frames 4.04 of 5. Phase 9's cut-off GPT scenes compiled with today's compiler: 2.67 → 4.56, the same as looking at frames. $0.66.
- `compile(src, { lint: true })`: warnings, notes and timing without audio encoding (25× faster); tools/warning-counts.mjs uses it.
- tools/warning-counts.mjs `--sizes`: voice overlaps and late voices by size. Overlaps over 0.5 s stay warnings (D-043).
- A voice that ends up to 1.5 s after the reel lengthens it to the voice end + 0.3 s (the last part in an `auto` reel), with a note; the scene is compiled again with the same voices. 45 of 49 saved answers with that warning were within 1.5 s; short answers without warnings 395 → 409. app-tap was 0.08 s short with the Piper voice and is now 7.4 s.

## 0.11.0 — 2026-12-16 (Catch what frames catch)
- npm package: only the tools users run (render, share, shot3d, split) plus docs/LANGUAGE.md; 51 → 38 files, 96.8 → 81.7 kB. Tested by installing the tarball into an empty folder.
- A centred `text` that runs past an edge but fits when anchored at that side is anchored there, with a note (99 texts in 23 saved answers, mostly titles at a left margin); other texts past the frame are warnings with the fix. tools/warning-counts.mjs counts each warning kind over saved answers and agent runs.
- Warning when nothing can be seen at the poster frame (every shape faded, hidden or scaled to 0), or when a scene has no shapes at all. 10 saved answers and 1 agent run get it; the frames checked were empty. Saved short answers without warnings: 404 → 395.

## 0.10.0 — 2026-12-16 (Share and check)
- `tinyreel share scene.reel`: a playground link that carries the scene (deflate + base64url in the hash, same as the Share button; tools/share.mjs). Gallery scenes: 665–1,985 characters. docs/LANGUAGE.md: an "Open in the playground" link under every still.
- Agent runs keep their last built scene; tools/agent-judge.mjs scores two frames with a judge model. 18 new runs (evals/agent-v2): 3.56 → 4.22 of 5 with frames (bench/AGENT.md); $0.72.
- Playground: line numbers with error, warning and note marks; warnings and notes are listed too (before, only errors were), and clicking one selects its line. tools/playground-still.mjs checks a broken line gets its mark.
- tools/stagger-savings.mjs also measures `prefix-*` wildcards: 0.24 % of answer tokens, so they were not added (D-036).

## 0.9.0 — 2026-12-16 (Even fewer tokens)
- One motion line for many shapes: `fade a,b,c 0s..0.5s stagger=0.2` (each next id 0.2 s later). tools/stagger-savings.mjs: in 439 saved eval answers it would save 825 lines, 8,080 tokens (3.3 %). request-flow uses it (577 → 514 tokens).
- Player: the time pill fades out 0.8 s after play starts and comes back on pause or when the pointer moves, so it no longer covers long subtitles (player 7.9 KB).
- docs/LANGUAGE.md: every command with a small scene and its still (tools/language-stills.mjs, built into Pages media/lang/; a test compiles every block).
- Eval v5: four models on the 20 short briefs with today's prompt write 6 % fewer tokens (450 → 423 mean); Haiku 20/20 clean; $0.46 (bench/EVAL.md).

## 0.8.0 — 2026-12-16 (Fewer round trips)
- tools/agent-eval.mjs and bench/AGENT.md: agent runs over MCP with and without frames. MCP treats `null` tool arguments as none (a Gemini run crashed on it).
- MCP `tinyreel_render`: MP4 through tools/render.mjs; clear messages when ffmpeg or playwright-core is missing.
- Playground: "Copy prompt" button, help names `part … in=`, `sub=words`; it now reuses the gallery's Piper voices (it had fallen back to silent tracks); tools/playground-still.mjs checks it in CI.
- A voice up to 0.5 s early is moved after the previous one (`notes` in the result, `note:` in the CLI, "notes (fixed for you)" over MCP); bigger overlaps stay warnings. Saved eval answers: 360 → 367 clean.

## 0.7.0 — 2026-12-16 (Agent loop)
- `part 8s name in=fade|slide|wipe`: the part's shapes come in over 0.4 s; wipe slides a cover in the background colour away.
- An id from an earlier part may name a new shape in a later part (`title` in every part). Long-video eval: 6 briefs, 6 models.
- Visual check: tools/stills-check.mjs compares two frames per gallery scene with bench/stills.json (CI and check.sh).
- MCP `tinyreel_still`: a frame as PNG via headless Chrome `--screenshot` (no extra packages); tools/mcp-demo.mjs passes frames to the model.

## 0.6.0 — 2026-12-16 (Longer videos)
- `part 8s name` and `reel … auto`: longer videos in parts whose times start at 0; shapes made in a part show only in it.
- `chart id x,y WxH bars|line 12,18,9 labels=…`: parts `id-1…`, `id-l1…`, `id-v1…`, `id-axis`; bars grow from their base. data-story 651 → 407 tokens.
- `sub=words` (also `sub=dark,words`): karaoke-style word highlight from syllable timing. Subtitles too wide for the frame wrap; a subtitle ends when the next starts.
- `rect … 40,20` and `circle … r=8` compile. Eval set for long videos (`--set long`).

## 0.5.0 — 2026-12-16 (Reach)
- Compiler accepts more forms models write: `color id 1s #f00` (from the shape's own fill), `sfx click 1s`, `say 1s en="…"`.
- Eval v3 (`--max-tokens`): Qwen 3.8 Flash 20/20; four weaker models 69 → 73 of 80.
- Playground: language picker for `langs=` scenes, 3D shots from examples/.
- Effects and drums keep a noise level per frame: drums 6.9 → 2.2 dB band error (format unchanged).
- npm-ready package (76 kB); `tinyreel-mcp` now starts through npx. Not published yet (owner, last).

## 0.4.0 — 2026-12-16 (Integrations)
- MCP server `bin/tinyreel-mcp.js` (tinyreel_guide, tinyreel_check, tinyreel_build; stdio, no dependencies); tools/mcp-demo.mjs.
- 3D shots: tools/shot3d.mjs renders a tinythree scene to WebGL frames (or SVG paths); new shape `shot … [at=] [loop]`; example atom-3d.
- Music: chords `C4+E4+G4` in tone/notes, `drums 1s..5s "khsh" bpm=120`; jingle has a beat.
- Prompt: speech timing hint (warnings 77 → 41 over 8 models); `fade`/`scale` accept one value and one time.
- Eval: `--tag` runs, prompt hashes, prompts kept in evals/system-prompts/.

## 0.3.0 — 2026-12-16 (Scenarios)
- Encoder presets `reel … audio=small|speech|music` (encoder only, format unchanged); tools/quality.mjs → bench/QUALITY.md.
- Languages: `langs=tr,de` and `tr="…"` translations on say/sub/text/code; `build --lang`; one SVG per language.
- Shapes `icon` (44 own line icons) and `image` (embedded data URI); warning for a second `color` on one object.
- Model eval: 20 briefs, tools/eval.mjs (offline scorer + OpenRouter client), 8 models scored in bench/EVAL.md (151/160 compile).
- New scenes: greeting (three languages), jingle with `audio=music`, request-flow. Benchmark 3.6× over eight hand-written scenes.

## 0.2.0 — 2026-12-16 (Showcase)
- License changed to Apache-2.0 with an output exception for produced files (NOTICE).
- Piper neural voice backend (offline, subprocess); `build --voice espeak|piper|none`; gallery voiced with Piper LJSpeech.
- New shape `code` (monospace, .reel syntax colours) and motion `type` (letter-by-letter reveal with cursor).
- Warnings for overlapping `say` lines and voices that run past the reel; subtitle end = encoded voice length, so rebuilds are byte-identical.
- tools/split.mjs (code → video side by side), tools/explainers.mjs (four codec explainers from real data), tools/media.mjs (MP4, WebP, GIF, posters on GitHub Pages).
- New scenes: agent-edit, code-to-video, banner, four explain-* scenes. README showcase, CITATION.cff, social preview, launch texts.
- Benchmark: 3.5× fewer tokens than SVG + CSS over six hand-written scenes (generated scenes excluded).

## 0.1.0 — 2026-12-16
- `.reel` language: 7 shapes, 9 motions, 5 sound commands, subtitles.
- codeaudio encoder/decoder (MDCT, q9, noise bands) and the embedded player (audio-clocked, seekable).
- CLI: build, check, stats, audio, wav, tokens. MP4/PNG renderer, gallery builder, token benchmark.
- Playground with live build, voice reuse, audio drop and share links.
- Five example scenes; benchmark: 3.2× fewer tokens than SVG + CSS for picture and motion.
