# Edit eval notes

Run on 2026-12-17 (phase-16/01): four models, 12 cases from six examples, one pass, temperature 0, $0.25 in all. Table: [bench/EDIT.md](../bench/EDIT.md).

## What happened
- All 48 answers compiled and all 48 changes landed. The README heading said "editing is a one-line change"; measured, the median answer rewrites 2 lines (2 out, 2 in) and a pure text or color change rewrites 1, so it now says "a line or two".
- The bigger edits are the ones that need more lines by nature: French for four lines (6 rewritten), a fifth bar with its value and motions (up to 9 added, 7 removed), three moves twice as long (some models also moved the pulses that follow, which keeps them in step).
- Models kept the comments and order of the original. The four comment lines that changed were updated to match the edit (the build-with-languages line in greeting, the data-story header), so the diff a person reviews is the change itself.
- One answer has a new warning: Gemini placed the added voice at 6.2 s over the voice before; `say +0.3s` or the warning's own fix would have placed it. A one-pass edit does not see the voice lengths; an agent sees the warning and fixes it in one rebuild (bench/AGENT.md).

## Cost
- Each answer returns the whole reel: median 600 to 1,450 answer tokens (reasoning included) for reels of 390 to 780 tokens. Answering with only the changed lines would cost less; coding agents already do this with their file edit tools, so no diff format is added to the language (D-050).
