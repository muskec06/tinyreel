# Instructions for AI agents

This repo is **tinyreel**: a `.reel` scene compiles to one SVG with animation, subtitles and sound.
When a user asks you to "use tinyreel" to make a video, explainer, demo or jingle:

1. **Set up:** `npm install`. Optional: `sudo apt install espeak-ng` (voices) or Piper with a voice in `~/.local/share/tinyreel/voices` (natural voice, see README; `node bin/tinyreel.js voice` says which voice a build uses), Chrome + ffmpeg (MP4).
2. **Learn the language:** read [`ai/SYSTEM_PROMPT.md`](ai/SYSTEM_PROMPT.md) once (~1,300 tokens). Do not copy an example; write the user's scene.
3. **Write and check:** save as `out/<name>.reel` (`out/` is git-ignored), then
   `node bin/tinyreel.js check --fix out/<name>.reel` (`--fix` applies each `did you mean` for you) and fix every `file:line:` error left.
   Over 15 s: write `reel 640x360 auto` and `part 8s <name>` blocks; each part's times start at 0, and warnings name the part.
   Repeated shapes have one-line forms: `row` for equal labelled boxes (an array, a queue), `chart` for bars, `fade a,b,c … stagger=` for many ids.
4. **Build:** `node bin/tinyreel.js build out/<name>.reel -o out/<name>.svg`. A warning such as `voice starts at 3.40s while line 29 speaks until 3.94s` gives the fix: move that `say`, or write `say +0.2s "…"` to start it 0.2 s after the voice before (or lengthen the reel). The `voice times:` line after it shows where every voice really starts and ends, so one move does not cause the next overlap. To test one effect, use a small scene under another name; if a build replaces most of the scene, the MCP server says so (`since the last build: 11 shapes → 1`): build the whole scene again before you finish. Over MCP, change a built scene with `tinyreel_build {name, edits: [{old, new}]}`: one call sends only the changed text and rebuilds (in live runs, cost per run fell 3–33 %, bench/AGENT.md); `file` builds a .reel you keep yourself. For a long video, a sound that comes back (a jingle, a drum bar) costs almost nothing when repeated exactly, since it is written once; vary it only on purpose. `tinyreel stats out/<name>.svg` shows what repeats saved and how many bytes load before the first sound.
5. **Look before you render:** `node tools/render.mjs out/<name>.svg -o out/<name>.png --still 3`, open the PNG, fix overlaps (subtitles use the bottom 40 px).
   3D moment: write a [tinythree](https://github.com/muskec06/tinythree) scene `out/<name>.t3`, run `node tools/shot3d.mjs out/<name>.t3 -o out/<name>.shot.svg` (WebGL frames, about 40 KB a second), then place it with `shot id x,y WxH "<name>.shot.svg" [at=1s] [loop]`.
6. **Render (if asked for a video):** `node tools/render.mjs out/<name>.svg -o out/<name>.mp4` (writes `out/<name>.vtt` too when the scene has subtitles; give both; for an upload site that shows the .vtt as captions add `--no-subs`, so they are not also drawn in the picture)
7. **Report:** give the SVG (plays in any browser, click to start) and the MP4; mention `node bin/tinyreel.js tokens out/<name>.reel`; `node bin/tinyreel.js share out/<name>.reel` gives a playground link to it.
