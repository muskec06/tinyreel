# phase-94/01 — A neural voice without settings

Piper voices are far closer to natural speech than espeak-ng, but the CLI and the MCP server use Piper only when TINYREEL_PIPER_MODEL names a model. The recorded MCP demo (phase 92) fell back to espeak for that reason. A default folder makes a downloaded voice just work.

## Do
- src/node.js `selectVoice`: in auto mode, when TINYREEL_PIPER_MODEL is unset, look for a Piper model in `TINYREEL_VOICES`, else `$XDG_DATA_HOME/tinyreel/voices`, else `~/.local/share/tinyreel/voices`: files `*.onnx` that have their `*.onnx.json` next to them; prefer one whose name starts with `en_US`, else the first by name. Use it as the default model (multilingual `voiceFor` keeps working from that folder). `--voice piper` uses it too, and its error names the folder when none is found.
- `tinyreel voice`: prints the backend a build would use, the model path, and why (TINYREEL_PIPER_MODEL, the voices folder, espeak-ng fallback, or none), and where to put a voice. No network.
- Tests (test/node.test.js or the file that tests selectVoice): a temp folder with fake `en_US-x.onnx` + `.onnx.json` and `de_DE-y.onnx` + json, a fake piper `has`; env without TINYREEL_PIPER_MODEL picks en_US-x; an .onnx without its json is skipped; TINYREEL_PIPER_MODEL still wins.
- README (voice section) and AGENTS.md: put a Piper voice (`.onnx` + `.onnx.json`) in ~/.local/share/tinyreel/voices; `tinyreel voice` to see what is used. CHANGELOG line.

## Out of scope
Downloading voices (an external service; the user does it); the encoder; the gallery's voices.
