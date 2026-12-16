#!/usr/bin/env bash
# Session setup: dependencies and the optional voice engine.
set -e
cd "$(dirname "$0")/.."
npm ci --no-audit --no-fund >/tmp/npm-ci.log 2>&1 || { tail -5 /tmp/npm-ci.log; exit 1; }
command -v espeak-ng >/dev/null || (sudo -n apt-get install -y espeak-ng >/dev/null 2>&1 || apt-get install -y espeak-ng >/dev/null 2>&1) || echo "espeak-ng missing: voices fall back to estimates"
echo "node $(node -v) · espeak-ng: $(command -v espeak-ng >/dev/null && echo yes || echo no) · ffmpeg: $(command -v ffmpeg >/dev/null && echo yes || echo no)"
