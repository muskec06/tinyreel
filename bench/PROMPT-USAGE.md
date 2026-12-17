# What saved answers use from the prompt

184 answers (v11 and v13, short and long briefs, four models), read by `node tools/prompt-usage.mjs --write`. "Used" counts answers with at least one such line; "named in a message" counts those whose error or warnings name the command (a rough sign of trouble, not proof). The prompt is 1298 tokens (o200k_base).

| taught | used by | named in a message |
|---|---:|---:|
| scene: poster= | 166 | 0 |
| scene: sub=dark | 20 | 0 |
| scene: sub=words | 60 | 0 |
| scene: audio= | 83 | 0 |
| scene: langs= (and tr="…") | 8 | 0 |
| scene: auto + part | 20 | 0 |
| part in= | 19 | 2 |
| rect | 113 | 0 |
| rect r= | 113 | 0 |
| circle | 93 | 0 |
| ellipse | 6 | 0 |
| line (shape) | 41 | 11 |
| path | 23 | 0 |
| poly | 3 | 0 |
| text | 157 | 3 |
| text anchor= | 140 | 3 |
| text font=mono | 15 | 2 |
| code | 10 | 0 |
| code lh= | 8 | 0 |
| icon | 47 | 2 |
| image | 0 | 0 |
| chart | 8 | 1 |
| chart trend= | 1 | 1 |
| in=parent (nesting) | 54 | 0 |
| paint: op= | 46 | 0 |
| paint: dash= | 16 | 0 |
| paint: cap= / join= | 40 | 0 |
| move | 115 | 8 |
| move from= | 113 | 8 |
| fade | 152 | 0 |
| scale | 89 | 0 |
| scale axis= | 27 | 0 |
| origin= | 33 | 0 |
| spin | 12 | 0 |
| color | 35 | 0 |
| color prop=stroke | 11 | 0 |
| pulse | 26 | 0 |
| draw | 43 | 0 |
| show / hide | 28 | 1 |
| type | 15 | 0 |
| type cursor | 14 | 0 |
| count | 15 | 0 |
| ease= | 134 | 0 |
| ease=back | 64 | 0 |
| stagger= | 21 | 0 |
| one motion, many ids (a,b) | 58 | 2 |
| say | 113 | 7 |
| say +0.3s | 35 | 1 |
| say voice= / rate= | 5 | 1 |
| say nosub | 0 | 0 |
| sub (no voice) | 2 | 0 |
| sfx | 83 | 0 |
| tone | 8 | 0 |
| notes | 22 | 0 |
| notes chord C4+E4 | 4 | 0 |
| drums | 3 | 0 |
| wave= | 24 | 0 |
| vol= | 31 | 0 |

## The draft trim

Low counts follow the briefs, not the models: no brief asks for a picture (`image`) or a caption without a voice, so no feature is cut. [`ai/SYSTEM_PROMPT.trim.md`](../ai/SYSTEM_PROMPT.trim.md) keeps every line and writes the three tables as lists: 1298 → 1234 tokens. Eval v14 (phase-44/02) ran it: 71 of 80 clean, against 74 (v13) and 72 (v11) with the full prompt, under the 72 it had to reach, so the prompt keeps its tables (D-067).
