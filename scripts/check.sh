#!/usr/bin/env bash
# Tests + example check + benchmark, summaries only.
set -o pipefail
cd "$(dirname "$0")/.."
npm test >/tmp/test.log 2>&1; t=$?
grep -E "^# (tests|pass|fail)" /tmp/test.log | tr '\n' ' '; echo
[ $t -ne 0 ] && { grep -B2 -A12 "not ok" /tmp/test.log | head -40; exit 1; }
node bin/tinyreel.js check examples/*.reel | grep -v ": ok" ; [ ${PIPESTATUS[0]} -ne 0 ] && exit 1
node tools/bench.mjs > /tmp/bench.log 2>&1 || { tail -5 /tmp/bench.log; exit 1; }
tail -1 /tmp/bench.log
echo "check: ok"
