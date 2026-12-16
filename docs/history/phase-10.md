# Phase 10 handoffs (older)

### phase-10/01-off-frame-text — done (c87d6a2)
- What exists: `offFrame()` in src/compile.js (uses textLines; left/right/top/bottom, anchor hint); test in test/compile.test.js; tools/warning-counts.mjs (warning kinds over saved answers + agent runs, `--show kind`)
- Measured: 23 of 523 compiling answers warn (mostly GPT titles at x≈30–90); gallery and LANGUAGE.md: none · Decision: D-038
- Next: phase-10/02 empty poster (warning-counts already has the `empty-poster` kind)

### phase-10/02-empty-frame — done (147b0b9)
- What exists: `emptyPoster()` in src/compile.js; "no shapes" warning; tests in test/compile.test.js; LANGUAGE.md `sub` block got an icon
- Measured (tools/warning-counts.mjs): 10 saved answers + 1 agent run; 4 rendered and checked, 3 empty; the 4th (poster on a part boundary) led to the 0.05 s look-back · Decision: D-039
- Next: phase-10/03 re-score (EVAL.md / AGENT.md not rewritten yet)

### phase-10/03-rescore — done (7e84a4d)
- Found: off-frame text hit 99 texts in 23 answers, nearly all long videos (titles at x≈40 left centred; rendered GPT tutorial: "01 Edit a file" cut off)
- Changed: offFrame() anchors such texts (anchor=start/end + note) when they then fit; gallery unchanged; tests updated (D-040)
- Re-scored, no spend: short clean 404 → 395 (empty posters), long 30 → 30; EVAL.md, AGENT.md, NOTES, README rewritten · Next: phase-10/04 package check

### phase-10/04-package-check — done (e7ef70a)
- What exists: package.json `files` trimmed (D-041): 38 files, 81.7 kB; tarball installed in an empty folder: check/build/share and tinyreel-mcp (5 tools) work
- Found: there is one package; MCP via npx needs `npx -y -p tinyreel tinyreel-mcp` — written into phase-5/04 (owner, last), which now lists v0.2.0 … v0.10.0
- Next: phase-10/05 gate

### phase-10/05-phase10-gate — done (2f4b601)
- What exists: docs/reports/2026-12-16-phase-10.md, CHANGELOG/package/CITATION 0.11.0, PROJECT §5 phase 11, docs/steps/phase-11/01..05; release step lists v0.2.0 … v0.11.0
- Decision: phase 11 goes after the two largest warning kinds left (voice past the end 49, overlaps 52); release stays with the owner, last
