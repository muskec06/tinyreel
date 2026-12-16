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
# the gallery must match the compiler (Pages checks the same; voices are reused from the committed files)
if git diff --quiet docs/gallery; then
  TINYREEL_VOICE=none npm run build >/tmp/gallery.log 2>&1 || { tail -5 /tmp/gallery.log; exit 1; }
  git diff --quiet docs/gallery || { git diff --stat docs/gallery | tail -3; echo "gallery is stale: rebuild it (with Piper, see STATUS) and commit"; git checkout -q docs/gallery; exit 1; }
fi
echo "check: ok"
