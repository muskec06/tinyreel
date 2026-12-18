#!/usr/bin/env bash
# Tests + example check + benchmark, summaries only.
set -o pipefail
cd "$(dirname "$0")/.."
npm test >/tmp/test.log 2>&1; t=$?
grep -E "^# (tests|pass|fail)" /tmp/test.log | tr '\n' ' '; echo
[ $t -ne 0 ] && { grep -B2 -A12 "not ok" /tmp/test.log | head -40; exit 1; }
node bin/tinyreel.js check examples/*.reel | grep -v ": ok" ; [ ${PIPESTATUS[0]} -ne 0 ] && exit 1
node tools/bench.mjs > /tmp/bench.log 2>&1 || { tail -5 /tmp/bench.log; exit 1; }
grep -F "**total**" /tmp/bench.log
grep -F "**total**" /tmp/bench.log | cmp -s - <(grep -F "**total**" bench/RESULTS.md) || { echo "bench/RESULTS.md is out of date: npm run bench"; exit 1; }
# warning counts on saved answers must match the compiler (bench/WARNINGS.md)
node tools/warning-counts.mjs --check > /tmp/warnings.log 2>&1 || { tail -2 /tmp/warnings.log; exit 1; }
node tools/models-page.mjs --check > /tmp/models.log 2>&1 || { tail -2 /tmp/models.log; exit 1; }
# README numbers that a script can work out must match their sources
node tools/svg-check.mjs --check > /tmp/svgcheck.log 2>&1 || { tail -3 /tmp/svgcheck.log; exit 1; }
node tools/edit-eval.mjs --check > /tmp/edit.log 2>&1 || { tail -1 /tmp/edit.log; exit 1; }
node tools/edits-page.mjs --check > /tmp/edits.log 2>&1 || { tail -1 /tmp/edits.log; exit 1; }
node tools/readme-numbers.mjs --check > /tmp/readme.log 2>&1 || { grep -E 'MISS|differ' /tmp/readme.log; exit 1; }
# the gallery must match the compiler (Pages checks the same; voices are reused from the committed files)
if git diff --quiet docs/gallery; then
  TINYREEL_VOICE=none npm run build >/tmp/gallery.log 2>&1 || { tail -5 /tmp/gallery.log; exit 1; }
  git diff --quiet docs/gallery || { git diff --stat docs/gallery | tail -3; echo "gallery is stale: rebuild it (with Piper, see STATUS) and commit"; git checkout -q docs/gallery; exit 1; }
fi
# two frames per gallery scene against bench/stills.json (skipped without Chrome); after a wanted visual change: --update
chrome=0; for c in "${CHROME_PATH:-}" /usr/bin/google-chrome /usr/bin/chromium /opt/pw-browsers/chromium; do [ -n "$c" ] && [ -x "$c" ] && chrome=1; done
if [ $chrome = 1 ]; then
  node tools/stills-check.mjs > /tmp/stills.log 2>&1 || { cat /tmp/stills.log | tail -8; echo "if the change is wanted: node tools/stills-check.mjs --update"; exit 1; }
  tail -1 /tmp/stills.log
  # the player by touch: tap plays and pauses, a drag along the bottom strip seeks
  node tools/touch-check.mjs > /tmp/touch.log 2>&1 || { tail -3 /tmp/touch.log; exit 1; }
fi
# the CLI under bad input (tools/mcp-fuzz.mjs does the MCP server): every run fails with a message, nothing is overwritten (about 5 s)
node tools/cli-fuzz.mjs > /tmp/cli-fuzz.log 2>&1 || { tail -5 /tmp/cli-fuzz.log; exit 1; }
tail -1 /tmp/cli-fuzz.log
# the playground under bad input: no uncaught error, no freeze over 2 s, a message for each (about 30 s; needs Chromium)
if [ -e /opt/pw-browsers/chromium ] || [ -e /usr/bin/chromium ] || [ -e /usr/bin/google-chrome ] || [ -n "$CHROME_PATH" ]; then
  node tools/playground-fuzz.mjs > /tmp/pg-fuzz.log 2>&1 || { tail -5 /tmp/pg-fuzz.log; exit 1; }
  tail -1 /tmp/pg-fuzz.log
  # damaged built files: CLI, decoder and player give a message, never a crash (about 35 s)
  node tools/damage-fuzz.mjs > /tmp/damage-fuzz.log 2>&1 || { tail -5 /tmp/damage-fuzz.log; exit 1; }
  tail -1 /tmp/damage-fuzz.log
  # the player for everyone: keyboard, screen reader name and state, reduced motion, subtitle contrast (about 20 s)
  node tools/a11y-check.mjs > /tmp/a11y.log 2>&1 || { tail -5 /tmp/a11y.log; exit 1; }
  tail -1 /tmp/a11y.log
  # the README runs as written: its commands in a fresh clone, its relative links resolve (about 30 s)
  node tools/readme-run.mjs > /tmp/readme-run.log 2>&1 || { tail -5 /tmp/readme-run.log; exit 1; }
  tail -1 /tmp/readme-run.log
  # a 5-minute video: the click does not hold the page (decoding in a worker), samples identical (about 20 s)
  node tools/long-check.mjs 5 > /tmp/long.log 2>&1 || { tail -5 /tmp/long.log; exit 1; }
  tail -1 /tmp/long.log
  # several videos inline on one page: no shared keyframes, titles or clocks; each plays alone (about 10 s)
  node tools/many-check.mjs > /tmp/many.log 2>&1 || { tail -5 /tmp/many.log; exit 1; }
  tail -1 /tmp/many.log
  # docs/EMBED.md: its table is what embedding each way keeps, as checked in the browser (about 15 s)
  node tools/embed-check.mjs > /tmp/embed.log 2>&1 || { tail -3 /tmp/embed.log; exit 1; }
  tail -1 /tmp/embed.log
fi
# the package as npm ships it: installed from its tarball in an empty project, the CLI and the MCP server work
node tools/pack-check.mjs > /tmp/pack.log 2>&1 || { grep -E "FAIL|pack:" /tmp/pack.log; exit 1; }
tail -1 /tmp/pack.log
echo "check: ok"
