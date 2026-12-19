# phase-158/01 — Turn about the shape

Phase 157: `spin earth 15.5s..21.5s -360` with a harbour `in=earth` at its edge made the Earth wobble, because the default centre is the group's bounding box (shape plus children). An author means the shape's centre.

## Do
- Find how spin/scale pick their default origin (src/compile.js: transform-box, motionCss spin/scale, wraps). For a shape with `in=` children and no `origin=`, use the shape's own centre (centreOf) as an explicit origin. Shapes without children: unchanged output (byte-identical).
- Count before changing: gallery scenes and saved answers (evals/responses*/) with spin/scale on a shape that has children and no origin=. Rebuild the gallery; for each changed scene LOOK at a still and say in the handoff why it is right (or keep the old behaviour where a group centre was clearly meant, and record why).
- Tests: a spinning circle with a child at its edge keeps its centre fixed. LANGUAGE.md spin/scale: "about the shape's centre (its children turn with it)". DECISIONS. tides.reel may drop `origin=` if the output is the same.

## Out of scope
Guide changes; new motions.
