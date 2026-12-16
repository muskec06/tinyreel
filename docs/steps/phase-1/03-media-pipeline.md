# phase-1/03 — Media pipeline on GitHub Pages

## Goal
Every scene has an MP4 with sound, an animated WebP/GIF preview and a poster, built in CI and served
from Pages (D-011), so the README can show real video without binaries in git.

## Do
- `tools/media.mjs`: for each docs/gallery/*.svg → site/media/<name>.mp4 (render.mjs), <name>.webp
  (ffmpeg, 640 px, 12 fps, loop, < 1.5 MB) with GIF fallback, <name>.jpg poster.
- pages.yml: install espeak-ng + ffmpeg (+ the voice from step 01 if configured), `npm ci`,
  `npm run build`, `node tools/media.mjs`, upload repo root + site/media as the Pages artifact.
- site/media/index.json with sizes and durations; check the WebP size budget in CI (fail if over).
- A `media` section in the playground footer: "Download MP4" for built-in examples.

## Done when
- Pages workflow green (needs Pages source = GitHub Actions; if still off, say so in the handoff and
  keep the job runnable); URLs listed in the handoff; check.sh green.

## Out of scope
README rewrite (step 05). Uploading media anywhere else.
