# phase-1/03 — CI video gallery and hero video

## Goal
Every push proves the pipeline end to end and produces shareable videos.

## Do
- CI job `render`: install espeak-ng, `npm run build`, render every docs/gallery/*.svg to MP4 with tools/render.mjs, upload as artifact `videos`.
- Render a 1280x720 social preview PNG (docs/social-preview.png, < 150 KB) from hello at its poster time.
- README: link the latest videos artifact; add the social image path to the repo description notes for the owner.

## Done when
- CI green with the artifact; social image committed; check.sh green.

## Out of scope
Uploading videos anywhere outside GitHub.
