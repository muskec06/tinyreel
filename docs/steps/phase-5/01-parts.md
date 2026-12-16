# phase-5/01 — Parts: longer videos without absolute times

## Goal
A 60-second video is written as parts whose times start at 0, so a model never adds up absolute seconds.

## Do
- `part 8s [name]` line: every time after it (motions, sounds, subs, `at=`) is relative to the part's start; the reel's
  duration may be `auto` (sum of parts). Ids stay global. Warnings name the part and its local time.
- Old files (no `part`) compile byte-identical. SYSTEM_PROMPT row (stay < 1,300 tokens), test, AGENTS.md hint.
- A 30–45 s example in parts; eval: 3 long briefs for two cheap models, cap $0.5.

## Done when
- Example looks right in stills; tests; check.sh green.

## Out of scope
Scene transitions beyond fade/move.
