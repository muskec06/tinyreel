# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-9/05-phase9-gate](steps/phase-9/05-phase9-gate.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8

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
| 8 | Even fewer tokens | 5 | done |
| 9 | Share and check | 5 | active |

## Phase 8 — Even fewer tokens

| Step | State | Commit |
| --- | --- | --- |
| [01-stagger](steps/phase-8/01-stagger.md) | done | 6164767 |
| [02-pill-and-subs](steps/phase-8/02-pill-and-subs.md) | done | ceed943 |
| [03-eval-v5](steps/phase-8/03-eval-v5.md) | done | 8b12a3e |
| [04-reference-page](steps/phase-8/04-reference-page.md) | done | b572f15 |
| [05-phase8-gate](steps/phase-8/05-phase8-gate.md) | done | e20eb81 |

## Phase 9 — Share and check

| Step | State | Commit |
| --- | --- | --- |
| [01-share-links](steps/phase-9/01-share-links.md) | done | 3c6cbc7 |
| [02-wildcards](steps/phase-9/02-wildcards.md) | done (not added) | 72800b9 |
| [03-agent-quality](steps/phase-9/03-agent-quality.md) | done | 596952c |
| [04-playground-errors](steps/phase-9/04-playground-errors.md) | done | fd433e7 |
| [05-phase9-gate](steps/phase-9/05-phase9-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).

## Handoff notes (last 3)

### phase-9/03-agent-quality — done (596952c)
- Found: phase-7 runs kept no scene, so 18 runs were repeated into evals/agent-v2 (agent-eval keeps `reel`, `--dir`); tools/agent-judge.mjs (Sonnet 5.5, 2 frames, rubric) → `judge` in each run; bench/AGENT.md has both tables
- Result: judge mean 3.56 → 4.22 with frames; GPT 2.67 → 4.56 (titles cut off at the left without frames: `text` centres on x); Gemini 4.11 → 3.78 (one empty run)
- Spend $0.72 (total $6.99) · Decision: D-037 · Open: warn when text runs off the frame (good phase-10 step)

### phase-9/04-playground-errors — done (fd433e7)
- What exists: playground gutter (line numbers; ● red error, ● amber warning, • note) synced to the textarea; #err lists errors, warnings and notes (not "no voice engine"); click → selects the line
- Found: the playground used to show compile errors only, never warnings or notes
- Checked: tools/playground-still.mjs adds a broken line, waits for its gutter mark, clicks the error, checks the selection; also saves `-error.png`
- Note: done before 03, whose agent runs were still going · Next: phase-9/03 (in progress)

### phase-9/02-wildcards — done, not added (72800b9)
- Measured: tools/stagger-savings.mjs now also counts runs that name every shape with a common prefix: 135 runs, 665 tokens (0.24 %) on 517 answers; stagger alone 8,676 (3.1 %)
- Decision: D-036, no wildcards (bar was 1 %); listed in "Tried and rejected" · Next: phase-9/03 agent quality
