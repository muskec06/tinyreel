# phase-123/01 — A row of labelled boxes in one line

binary-search (phase 122) spends about a quarter of its tokens on fifteen numbered boxes: a path and fifteen text lines. Rows of equal boxes are common in teaching scenes (arrays, queues, memory cells, timelines).

## Do
- A `row` shape: `row id x,y WxH [gap=4] labels=a,b,c [r= fill= stroke= size= text=#color]`: equal boxes left to right with a centered label in each; its boxes are `id-1` … `id-n` (with their labels) for motion, as a chart's bars are; the row itself moves and fades as one.
- Rewrite examples/binary-search.reel with it; the stills must not change beyond the stills tolerance; tokens before and after (`npm run bench`).
- Keep it only if binary-search loses at least 15 % of its tokens and ai/SYSTEM_PROMPT.md stays under 1,300 tokens (one table row); else note the numbers and drop it (DECISIONS either way).
- If kept: spec/doc lines, AGENTS.md, a compile test (ids, geometry, labels), a `check` test for a bad `labels=` count or size; readme-numbers. A live run of a few models on one array brief only if the recorded spend allows (note it).

## Out of scope
Grids (rows of rows), player changes.
