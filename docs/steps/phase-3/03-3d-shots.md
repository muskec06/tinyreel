# phase-3/03 — 3D shots

## Goal
Short 3D moments (a rotating cube, a lit object) inside a reel, still one self-contained SVG.

## Do
- **Ask the owner first** what "tinythree" is (own library? license?) and whether it may be embedded.
- Without it: a `shape3d` prototype that projects a few polygons per keyframe (flat shading) into SVG paths;
  measure the size cost per second.

## Done when
- One example scene and its size cost in the handoff; or "skipped" with the reason.

## Out of scope
WebGL, textures.
