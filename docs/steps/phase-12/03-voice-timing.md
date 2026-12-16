# phase-12/03 — Voice timings in build results

## Goal
Voice overlaps are 10 % of saved answers. An agent fixing one overlap often creates the next, because it cannot see how long each line really is.

## Do
- MCP `tinyreel_build` and CLI `build`: when there is a voice warning, list each voice line as `line N: 2.10–4.35 s` (after nudges), short.
- Test (MCP fake voice); AGENTS.md step mentions it.

## Out of scope
Changing voice timing rules (D-043).
