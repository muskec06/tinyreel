# phase-192/02 — "Natural voice" button (only after the owner's yes)

## Do
- In the playground's #mix row, for English lines the browser reads: a button "Natural voice (about 75 MB, once)". On click a Web Worker loads onnxruntime-web, misaki-js 'gb' and en_US-ljspeech-medium, and compile() gets it as `voice`.
- Keep the model in the Cache API; show progress; on any failure fall back to the browser's voice and say so.
- onnxruntime-web and misaki-js are fetched by tools/vendor.mjs in the Pages workflow (D-147); the model comes from Hugging Face. Nothing in src/, the npm package or a built SVG.
- Test with a stub model; try the real one in Chromium, Firefox and WebKit, and have the owner listen.

## Out of scope
Other languages; espeak-ng.
