# phase-109/01 — Compressed on the wire

bench/SLOW.md serves files uncompressed. Most static hosts send `image/svg+xml` with gzip (or brotli), and tinyreel's digits compress about 4×. Nobody has measured what a viewer then waits for, nor whether the browser still hands the page the tracks while the compressed file arrives.

## Do
- tools/slow-check.mjs `--gzip` (rows added to the same bench, marked): serve each file with `Content-Encoding: gzip` (node:zlib, level 9 and the default) at 1.6 Mbit/s; measure bytes on the wire, picture, first sound, file in, and for the no-repeat 10-minute scene the seek pass.
- docs/EMBED.md "Serving": the MIME type (`image/svg+xml`), compression on, a cache header; how to check it (`curl -sI -H 'Accept-Encoding: gzip' URL`); which hosts compress SVG by default only with a link to their documentation, else say "check your host".
- If the measurement finds a problem (tracks held back until the end, for example), describe it in bench/SLOW.md and fix it only if the fix is small; else plan it.

## Out of scope
Brotli at build time, precompressed files in the repo, a server.
