# phase-10/02 — Warn when the poster frame is empty

## Goal
One Gemini agent run ended with both judged frames showing only a subtitle. A scene whose poster shows no shape is almost always a mistake.

## Do
- From motions, find which top-level shapes are visible (opacity > 0, not hidden, scale > 0) at the poster time; warn when none is.
- Count hits on saved eval and agent answers; test; gallery stays warning-free.

## Out of scope
Pixel checks.
