### Notes (phase 88)

Run on 2026-12-18 (phase-88/01): the six phase-21 briefs, the three phase-21 models, build only, temperature 0, with `write_file`, `edit_file` and `tinyreel_build {file}`; $0.57 in all (one Haiku run cut off by the network was run again).

- Every model did as asked: all 33 builds went by path, none sent the scene as text. All 18 runs built clean, as in v6.
- Haiku and GPT changed scenes with small edits (38–120 tokens each, a line or two). GPT wrote 20 % fewer scene tokens a run (1,247 → 998); Haiku 5 % (538 → 513), though it also rebuilt more (12 builds against 7).
- Gemini mostly rewrote the whole file with `write_file` instead of `edit_file`, and wrote 41 % more scene tokens a run (1,163 → 1,637).
- A by-path rebuild is two calls (edit, build), not one: turns went up for every model (Haiku 3.8 → 5.2, GPT 3.8 → 7.7, Gemini 10.2 → 11.5), and with each turn the model reads the whole conversation again, so cost per run rose 4–13 %.
- So the scene tokens a path saves (bench/MCP-FILE.md estimated 22 %) are smaller than what the extra turns cost on scenes this short (500–1,700 tokens). `file` stays as an option for agents that already keep files (D-084); `reel` stays first.
