# tinyreel — Claude Code rules

tinyreel compiles a short `.reel` scene into ONE self-contained SVG: shapes, CSS motion on one
timeline, subtitles, sound as `<audio-code>` (codeaudio) and a small player. Goal: the most
token-efficient way for AI to make narrated video, and a strong public showcase for the owner.
Agents that USE tinyreel follow AGENTS.md; this file is for developing it.

## Core rules
- Zero runtime dependencies in `src/`; browser and Node share the same modules. Node-only code in `src/node.js`.
- `decodeModel`, `domToModel`, `attachPlayer` are embedded via `Function#toString`: self-contained, no imports used inside.
- Output is deterministic: same `.reel` + same voice samples = byte-identical SVG.
- Format changes: update spec/CODEAUDIO.md in the same commit; old files must still decode.
- Language changes: update ai/SYSTEM_PROMPT.md (keep it under 1,300 tokens) and add a test.
- Honest claims only: README numbers come from `npm run bench` or a script in tools/.
- No copied code. New devDependencies must be MIT/BSD/Apache-2.0/ISC (no GPL: the player is embedded in user files). No large binaries in git (MP4, WAV: CI artifacts only).
- Every source file starts with `// SPDX-License-Identifier: Apache-2.0` and `// Copyright (c) 2026 Mustafa Keceli`.
- Commits are authored as Mustafa Keceli <52907382+muskec06@users.noreply.github.com>.

## Commands
- `bash scripts/setup.sh` — start of every session (npm ci, espeak-ng if possible)
- `bash scripts/check.sh` — tests + example check + bench, prints summaries only
- `node bin/tinyreel.js build|check|stats|audio|wav|tokens …` · `npm run build` (gallery) · `npm run bench`
- `node tools/render.mjs x.svg -o x.png --still 3` — LOOK at a still after any visual change; a wanted gallery change → `node tools/stills-check.mjs --update`

## Session routine
Reading order (only these): docs/STATUS.md → docs/DECISIONS.md → the step file → files the step names.
Do not scan the whole repo; grep and read line ranges.
- One step per session; respect its "Out of scope". Too big: split into NNa/NNb, do NNa.
- When unsure, pick the most reasonable option, note it in the handoff; lasting choices go to DECISIONS.md.
- Stop and ask only for product, cost, external service (npm publish, accounts) or license decisions.
- main is always green: `bash scripts/check.sh` → commit → `git push origin main`. No pull requests.
- Unfinished: green → push main, step "partial"; red → push `wip/<step>`, STATUS says so. Write a "Left" list.

Handoff note in STATUS.md after every step (max 8 lines):
```
### <step> — done|partial (<hash>)
- What exists: … · Next step will use: … · Run: … · Decision: … · Open: … · Left: …
```
STATUS keeps the phase table, the last 3 handoffs and "Tried and rejected" (max 5 lines); older notes → docs/history/.
The gate step of a phase writes the next phase's step files from docs/PROJECT.md §5.
DECISIONS.md: one line `D-NNN | date | step | decision | reason`; replaced ones get "→ replaced by D-MMM".
Report (docs/reports/YYYY-MM-DD-<phase>.md, max 30 lines) at each phase end or when the user asks for "rapor".

## Token discipline
- Never read generated SVGs, package-lock.json or node_modules; use `tinyreel stats` / `grep -c`.
- Test output: `npm test 2>&1 | tail -5`; long logs to /tmp, read only errors.
- Final message to the user: at most 10 lines, Turkish: what was done, tests, commit, next step.

## Language
Everything in the repo is English. Reply to the user in Turkish.
