# phase-4/01 — Errors weaker models make

## Goal
Raise valid answers for Llama, Qwen, Gemini Flash and DeepSeek (14–19 of 20 in bench/EVAL.md v2).

## Do
- From bench/EVAL.md list the error kinds (one color `color id 1s #b`, duplicate ids, `sfx click 1.55s`, a lone number
  where a span is expected). Per kind: accept it when the meaning is clear (test it), else make the error message name the fix.
- Re-score saved answers (no spend); then one v3 run of the four weaker models only, cap $1.

## Done when
- Valid answers up without prompt growth; numbers in EVAL.md and the handoff.

## Out of scope
Prompt rewrites beyond a line.
