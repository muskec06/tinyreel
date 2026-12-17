# Why voices overlap (phase-26/01)

`node tools/overlap-causes.mjs` (no model calls; voices timed by the compiler's estimate, as in bench/WARNINGS.md): 115 overlap warnings in 76 saved answers.

- Every one has an absolute start time (`say 3.2s …`). None is `say +0.3s …`: a relative start waits for the voice before it by construction.
- In 112 (97 %) the author left less time after the voice before than the prompt's own rule, 0.4 s a word; the median gap is 70 % of it. The compiler's estimate is 0.40 s a word (median), so the rule and the warning agree: models write the rule and then do not add it up.
- Median overlap 0.96 s; 51 (44 %) over 1 s. Overlaps up to 0.5 s are already moved, with a note (D-043), so these are the rest.
- A motion starts with the late voice (±0.1 s) in 39 (34 %); in 43 answers no overlapping voice has one, so moving the voice would put nothing out of step there. D-043's worry (a cascade that drags voices away from their motions) holds for a third.
- By model: Gemini 3.8 Flash 39, Llama 4 Maverick 31, GPT-6.2 Sol 10, Qwen 3.8 Flash 8, Claude Opus 7, Haiku 6, DeepSeek 6, Sonnet 4, agent runs 4.

Examples: Claude Haiku 5.5 v8 steps, line 31: 7 words before it, 2.5 s left (rule 2.8 s), 0.79 s over. Gemini v3 steps, line 43: 6 words, 2.4 s left, 0.63 s over (the voice before had itself been moved later). Llama v3 timeline, line 13: 4 words, 1.2 s left (rule 1.6 s), 0.54 s over.

Next (02): `say +…` covers all of them; the prompt states it as an option ("or `say +0.3s`"), and no answer took it where it mattered.
