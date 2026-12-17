# Phase-55 handoffs

### phase-55/01-rate-option — done (b39567c)
- What exists: `compile(src, { sr })` and `tinyreel build --sr 22050`; synths render at the rate (`atRate`), `trackToXml(tr, attrs, sr)`, voice/clip loaders get `{ sr }` (readWav(buf, to)), voice reuse keys carry the rate when it is not 16 kHz.
- Default 16 kHz: gallery rebuilds byte-identical. Test: a 22,050 Hz build keeps 440 Hz, length and voice timing.
- Next step will use: `--sr 22050` (and `TINYREEL_REVOICE=1` for the gallery) to measure size and fidelity per scene.
- Decision: no language keyword (say already has rate=; a build value, not a scene value). Playground clips stay 16 kHz.
- Run: `node bin/tinyreel.js build examples/hello.reel --sr 22050 -o /tmp/h.svg`.
