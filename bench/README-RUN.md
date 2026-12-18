# The README runs as written

Made by `node tools/readme-run.mjs --write`. Every command in the `bash`/`sh` blocks of README.md, AGENTS.md and docs/*.md, run in a fresh copy of the tracked files (uncommitted edits included; `my-scene.reel` and `scene.reel` are copies of examples/hello.reel (scene.reel is built once to `scene.svg`), `voice.wav` is made from out/hello.svg; voice: none). Pass: exit 0 and every file named after `-o` or `>` exists and is not empty.

| Doc | Command | Result | Detail |
|---|---|---|---|
| README.md | `git clone https://github.com/muskec06/tinyreel && cd tinyreel && npm install` | skipped | the tool makes its own copy of the repository (no network) |
| README.md | `sudo apt install espeak-ng` | skipped | installs system software |
| README.md | `node bin/tinyreel.js build examples/hello.reel -o out/hello.svg` | pass | 0.4 s, made out/hello.svg |
| README.md | `node bin/tinyreel.js check my-scene.reel` | pass | 0.1 s |
| README.md | `node bin/tinyreel.js check --fix my-scene.reel` | pass | 0.1 s |
| README.md | `node bin/tinyreel.js stats out/hello.svg` | pass | 0.1 s |
| README.md | `node bin/tinyreel.js audio voice.wav -o voice.xml` | pass | 0.2 s, made voice.xml |
| README.md | `node bin/tinyreel.js share my-scene.reel` | pass | 0.0 s |
| README.md | `node tools/render.mjs out/hello.svg -o out/hello.mp4` | pass | 14.2 s, made out/hello.mp4 |
| README.md | `node tools/render.mjs out/hello.svg -o out/clean.mp4 --no-subs` | pass | 13.9 s, made out/clean.mp4 |
| README.md | `node tools/split.mjs examples/hello.reel -o out/split.reel` | pass | 0.0 s, made out/split.reel |
| README.md | `pipx install piper-tts` | skipped | installs system software |
| README.md | `base=https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/ljspeech/medium` | skipped | downloads a voice (network) |
| README.md | `mkdir -p ~/.local/share/tinyreel/voices && cd ~/.local/share/tinyreel/voices` | skipped | downloads a voice (network) |
| README.md | `curl -LO $base/en_US-ljspeech-medium.onnx -LO $base/en_US-ljspeech-medium.onnx.json && cd -` | skipped | downloads a voice (network) |
| README.md | `node bin/tinyreel.js voice` | pass | 0.0 s |
| README.md | `node bin/tinyreel.js build examples/hello.reel -o out/hello.svg` | pass | 0.4 s, made out/hello.svg |
| README.md | `claude mcp add tinyreel -- node /path/to/tinyreel/bin/tinyreel-mcp.js` | skipped | registers the server with Claude Code (another program) |
| docs/EMBED.md | `node bin/tinyreel.js build scene.reel --preview -o scene.preview.svg` | pass | 0.6 s, made scene.preview.svg |
| docs/EMBED.md | `node tools/render.mjs scene.svg -o scene.mp4` | pass | 14.7 s, made scene.mp4 |
| docs/SOUND.md | `node tools/listen.mjs --wav out/listen` | pass | 0.4 s |
| docs/SOUND.md | `node tools/sfx-fidelity.mjs` | pass | 0.8 s |
| docs/SOUND.md | `node tools/loudness.mjs` | pass | 1.3 s |

16 commands run, 0 fail, 7 skipped.

Links: 105 relative links in 12 files (README.md, AGENTS.md, docs/*.md), 0 broken.
