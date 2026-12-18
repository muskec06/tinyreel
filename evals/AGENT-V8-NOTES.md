### Notes (phase 89)

Run on 2026-12-18 (phase-89/02): the six phase-21 briefs and models, build only, temperature 0; the brief adds that a change after the first build goes as `tinyreel_build {name, edits}`. $0.41 in all.

- All 18 runs built clean (as in v6 and v7). Every rebuild went by edits: 21 by edits, 0 by text (GPT's progress run needed no rebuild).
- Cost per run fell for every model against v6: Haiku $0.0030 → $0.0029, GPT $0.0229 → $0.0214, Gemini $0.0647 → $0.0434. Gemini took 6.5 turns, from 10.2 (v6) and 11.5 (v7 with file tools); GPT 3.8 as before; Haiku 4.3, from 3.8.
- Told about edits, Haiku and GPT rebuilt once in nearly every run (Haiku 2.2 builds a run, from 1.2), so their scene tokens did not fall much; what an edit sends is small (median 60 tokens; a few rewrote a whole block, up to 661).
- Unlike file tools (v7), edits cost no extra turn: the change and the build are one call. AGENTS.md and the build tool's description now lead with `edits` (D-085).
