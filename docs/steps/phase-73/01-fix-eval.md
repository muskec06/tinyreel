# phase-73/01 — Do examples help repair

Phase 72 made 99 % of line errors end with `e.g. …`. That is only useful if a model fixes more lines with it. Measure it, small and cheap.

## Do
- tools/fix-eval.mjs: from tools/fuzz.mjs, a fixed-seed sample of 30 broken scenes that fail with a line error (short hand-written examples, spread over error kinds). For each, the message as of 0.72.0 (compile with `git show 7073f73:src/<file>` copied to a temp folder) and as built.
- Send each scene once per message version to one cheap model (the cheapest of bench/EVAL.md, through the proxy, `--live`, `--max-usd 0.30`), asking for the whole fixed scene. Save answers under evals/fix/ with usage.
- Count per version: compiles clean; and keeps the scene (every line but the broken one unchanged). Table in bench/FIX.md (`--write` from saved answers). If the new messages do not help, say so.

## Out of scope
Changing messages again (note ideas for a later phase); more models.
