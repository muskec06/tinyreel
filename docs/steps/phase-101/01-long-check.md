# phase-101/01 — Long videos

The gallery's longest video is about 35 s. Explainers people make are minutes long. Phase 86 measured the start time of the gallery (slowest 0.71 s with the CPU slowed 4×); nothing measured a long scene.

## Do
- tools/long-check.mjs: generate scenes of 1, 3, 5 and 10 minutes (a part every 30 s, a say line every 6 s, a few moving shapes; voice none, so sound is the codeaudio of synthetic speech-like tracks or a music bed, whichever the compiler makes without Piper; say which). For each: build time, SVG bytes and gzip bytes; in Chromium: the time from a click to the first sound (`AudioBufferSourceNode.start`), the longest main-thread block during that (a PerformanceObserver for long tasks), and the JS heap after it.
- bench/LONG.md (`--write`). Fix every main-thread block over 1 s (for example decode the first seconds first and the rest in slices between frames, in the embedded player), with the decoded samples byte-identical (a test) and the player still self-contained.

## Out of scope
Streaming files; splitting a scene into several files.
