# phase-110/01 — Checks that do not flake

main must be green, and scripts/check.sh is the gate. Phase 109 saw long-check (5 min) fail once at 506 ms against a 500 ms limit, on a run where it usually measures 300–400 ms. A gate that fails on noise gets ignored.

## Do
- tools/check-spread.mjs: run one check (or all the timing ones) N times (default 5) and print min / median / max of each timed value against its limit.
- For each timing limit in what scripts/check.sh runs (long-check click to sound and longest task; playground-fuzz answer times; damage-fuzz freezes; test timeouts that are real limits): record the spread; where the worst run is within 2× of the limit, measure 3 times and use the median (or raise the limit to what the spread supports, saying so in the bench page).
- Prove a real regression still fails: make the player wait 1.5 s before starting sound (temporary, not committed) and see long-check fail with the median.
- bench/SPREAD.md with the table.

## Out of scope
Faster machines, retries that hide failures (a retry-until-pass loop is not allowed).
