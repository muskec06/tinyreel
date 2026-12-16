# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-8/01-stagger](steps/phase-8/01-stagger.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7

## Phases

| Phase | Name | Steps | State |
| --- | --- | --- | --- |
| 0 | Foundation | 1 | done |
| 1 | Showcase | 7 | done |
| 2 | Scenarios | 6 | done |
| 3 | Integrations | 5 | done |
| 4 | Reach | 5 | done |
| 5 | Longer videos | 5 | done (04 owner) |
| 6 | Agent loop | 5 | done |
| 7 | Fewer round trips | 5 | done |
| 8 | Even fewer tokens | 5 | active |

## Phase 7 — Fewer round trips

| Step | State | Commit |
| --- | --- | --- |
| [01-voice-nudge](steps/phase-7/01-voice-nudge.md) | done | 1473ee4 |
| [02-playground-new](steps/phase-7/02-playground-new.md) | done | 9ce8834 |
| [03-mcp-render](steps/phase-7/03-mcp-render.md) | done | 182f0cb |
| [04-agent-loop-eval](steps/phase-7/04-agent-loop-eval.md) | done | b42a619 |
| [05-phase7-gate](steps/phase-7/05-phase7-gate.md) | done | ba01bc2 |

## Phase 8 — Even fewer tokens

| Step | State | Commit |
| --- | --- | --- |
| [01-stagger](steps/phase-8/01-stagger.md) | done | 6164767 |
| [02-pill-and-subs](steps/phase-8/02-pill-and-subs.md) | done | ceed943 |
| [03-eval-v5](steps/phase-8/03-eval-v5.md) | pending | |
| [04-reference-page](steps/phase-8/04-reference-page.md) | done | b572f15 |
| [05-phase8-gate](steps/phase-8/05-phase8-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-8/04-reference-page — done (b572f15)
- What exists: docs/LANGUAGE.md (24 reel blocks, one per command + parts, langs, stagger); tools/language-stills.mjs (`--check` compiles only; else PNG stills at poster= into media/lang/, Pages step); test/language.test.js; README nav link
- Checked: contact sheet of all 24 stills (fixed a cut-off title: text anchors at the middle by default, now said on the page)
- Note: phase-8/03 eval-v5 runs in the background; done after this · Next: 03, then 05 gate

### phase-8/02-pill-and-subs — done (ceed943)
- What exists: src/runtime.js pill+label in a `knob` group: opacity 0 after 0.8 s of play, back on pause or pointermove (1.5 s); gallery rebuilt (+0.6 KB a file)
- Checked: Playwright stills of passwords paused (pill shown) / playing (hidden, subtitle clear) / pointer moved (shown); visual refs unchanged (UI hidden there)
- Decision: D-035 · Next: phase-8/03 eval-v5

### phase-8/01-stagger — done (6164767)
- What exists: `kind a,b,c time … stagger=s` expands in src/parse.js (one motion per id; also inside parts and with aliases); test in test/parse.test.js
- Measured: tools/stagger-savings.mjs — 439 saved answers, 175 with repeated lines, 825 lines / 8,080 tokens (3.3 %) saveable
- Prompt: one example in "Style that works" (1,299 tokens; trimmed "Start the next after it", easing default wording)
- Example: request-flow 577 → 514 tokens, SVG byte-identical; bench total 6,367 (5.0×) · Decision: D-034
- Next: phase-8/02 pill-and-subs

