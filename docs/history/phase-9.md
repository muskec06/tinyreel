# Phase 9 handoffs (older)

### phase-9/01-share-links — done (3c6cbc7)
- Found: the playground already had a Share button (`#z=` deflate-raw + base64url); this step adds the Node side
- What exists: tools/share.mjs (shareLink/readCode, `--gallery` lengths: 665–1,985 chars for hand-written scenes, 6,686 for the longest explainer); `tinyreel share file.reel`; LANGUAGE.md links via `language-stills.mjs --links`; tests decode every link
- Checked: a Node-made link opened in Chrome fills the editor with the exact file · Next: phase-9/02 wildcards

### phase-9/02-wildcards — done, not added (72800b9)
- Measured: tools/stagger-savings.mjs now also counts runs that name every shape with a common prefix: 135 runs, 665 tokens (0.24 %) on 517 answers; stagger alone 8,676 (3.1 %)
- Decision: D-036, no wildcards (bar was 1 %); listed in "Tried and rejected" · Next: phase-9/03 agent quality

### phase-9/04-playground-errors — done (fd433e7)
- What exists: playground gutter (line numbers; ● red error, ● amber warning, • note) synced to the textarea; #err lists errors, warnings and notes (not "no voice engine"); click → selects the line
- Found: the playground used to show compile errors only, never warnings or notes
- Checked: tools/playground-still.mjs adds a broken line, waits for its gutter mark, clicks the error, checks the selection; also saves `-error.png`
- Note: done before 03, whose agent runs were still going · Next: phase-9/03 (in progress)

### phase-9/03-agent-quality — done (596952c)
- Found: phase-7 runs kept no scene, so 18 runs were repeated into evals/agent-v2 (agent-eval keeps `reel`, `--dir`); tools/agent-judge.mjs (Sonnet 5.5, 2 frames, rubric) → `judge` in each run; bench/AGENT.md has both tables
- Result: judge mean 3.56 → 4.22 with frames; GPT 2.67 → 4.56 (titles cut off at the left without frames: `text` centres on x); Gemini 4.11 → 3.78 (one empty run)
- Spend $0.72 (total $6.99) · Decision: D-037 · Open: warn when text runs off the frame (good phase-10 step)

### phase-9/05-phase9-gate — done (9140848)
- What exists: docs/reports/2026-12-16-phase-9.md, CHANGELOG/package/CITATION 0.10.0, PROJECT §5 phase 10, docs/steps/phase-10/01..05
- Decision: phase 10 turns the judge's findings into compiler warnings (text off the frame, empty poster); release (phase-5/04) stays with the owner, last
