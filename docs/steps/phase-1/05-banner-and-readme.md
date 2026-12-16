# phase-1/05 — Animated banner and README showcase

## Goal
A README that sells itself in 10 seconds, structured like a research showcase.

## Do
- examples/banner.reel: 1280x400 loop made with tinyreel (logo, "picture · motion · words · sound",
  shapes morphing into a waveform). Media pipeline renders it; README top uses the Pages WebP.
- README sections: Overview → One file for picture, motion, words and sound (split demo from step 02,
  MP4 + SVG links) → Picture → Motion → Words → Sound (explainers from step 04) → Gallery (posters link
  to MP4, plus "open the SVG") → Benchmark → Use with AI → Limits → Citation → License.
- CITATION.cff (owner: Mustafa Keceli) and a BibTeX block; star-history chart image link.
- docs/social-preview.png (1280x640, < 300 KB) and a note in the handoff for the owner to upload it in
  Settings (the proxy cannot change settings).
- Keep README under ~250 lines; every number from bench/ or site/media/index.json.

## Done when
- README renders on GitHub with working media links; check.sh green.

## Out of scope
Launch posts (gate).
