# Phase 2 handoffs (older)

### phase-2/01-encoder-presets — done (335de72)
- What exists: `PRESETS` (codeaudio.js), `reel … audio=small|speech|music`, track attr `enc=`, tools/quality.mjs (`bandError`, `measure`) → bench/QUALITY.md
- Numbers: voice small 4,086 B/s 3.6 dB · speech 6,030 B/s 3.1 dB · music 8,541 B/s 2.9 dB; notes error 5.0 → 2.5 dB with music
- Decision: D-015 presets are encoder-only (no format change); transient handling skipped: whoosh error barely moves with presets (6.8 → 6.0 dB), so a gain-grouping change is not justified yet
- Next step will use: `selectVoice` + `voice=` per line for languages

### phase-2/02-multilingual — done (fc43f94)
- What exists: compile `opts.lang`, `opts.voiceFor`, `localize()`; scene `lang=`/`langs=`; CLI `--lang`; selectVoice().voiceFor (Piper `<lang>_*.onnx` in the model folder, else espeak); gallery + media build `<name>.<lang>`
- Run: put `de_DE-thorsten-medium.onnx` next to TINYREEL_PIPER_MODEL for German; Turkish uses espeak-ng
- Decision: D-016 one SVG per language (no in-player switch); the only Turkish Piper voice (dfki) is CC-BY-NC, so it is not used
- Open: playground has no language picker yet; typing cursor overshoots on proportional text (estimate)

### phase-2/04a-eval-harness — done (8f0a728)
- What exists: evals/prompts.jsonl (20 briefs), tools/eval.mjs (`extractReel`, `scoreAnswer`, `scoreModel`; `--write` → bench/EVAL.md; `--brief <id>` prints prompt + brief), test/eval.test.js re-scores evals/responses/* offline
- Next step will use: answers saved as evals/responses/<model>/<id>.txt
- Decision: step split; live API client waits for the owner's API, models and spend limit (04b)
- Left: 04b live eval; 05 phase-2 gate

### phase-2/03-icons-and-images — done (de7372b)
- What exists: src/icons.js (44 own line icons), shapes `icon id cx,cy name size=` and `image id x,y WxH "file"` (data URI, fit cover, >50 KB warns), examples/request-flow.reel, warning for a second `color` on one id/prop
- Run: `node bin/tinyreel.js build examples/request-flow.reel`; images resolve next to the .reel
- Decision: D-017; SYSTEM_PROMPT is 1,299 tokens (at the limit: trim before adding syntax)
- Open: playground cannot load images (no file access); icon list in the prompt is abbreviated

### phase-2/04b-live-eval — done (e6864b9)
- What exists: `tools/eval.mjs --live --model <ids> --max-usd N` (OpenRouter, key proxy-injected; NODE_USE_ENV_PROXY=1), evals/responses/<model>/ (8 models, answers + usage.json), bench/EVAL.md, README paragraph
- Numbers: 151/160 compile; Claude Haiku/Sonnet/Opus 5.5 and GPT-6.2 Sol 20/20; total $1.66
- Decision: D-018; empty answers (thinking ran out at 8,000 tokens) are saved and score as failures
- Idea for a later step: 46 of 67 warnings are overlapping voices; the prompt never says a word takes ~0.36 s
- Left: 05 phase-2 gate

### phase-2/05-phase2-gate — done (54e1bcf)
- What exists: docs/reports/2026-12-16-phase-2.md, CHANGELOG + package + CITATION 0.3.0, docs/steps/phase-3/01..05, PROJECT §5 phase 3 updated
- Owner: push tags `git tag -a v0.3.0 54e1bcf -m 0.3.0 && git push origin v0.3.0` (and v0.2.0 on 4cb6be5); npm publish decision
- Decision: phase 3 starts with the prompt timing fix the eval found (cheap, measurable)

## Phase 2 — Scenarios

| Step | State | Commit |
| --- | --- | --- |
| [01-encoder-presets](steps/phase-2/01-encoder-presets.md) | done | 335de72 |
| [02-multilingual](steps/phase-2/02-multilingual.md) | done | fc43f94 |
| [03-icons-and-images](steps/phase-2/03-icons-and-images.md) | done | de7372b |
| [04a-eval-harness](steps/phase-2/04a-eval-harness.md) | done | 8f0a728 |
| [04b-live-eval](steps/phase-2/04b-live-eval.md) | done | e6864b9 |
| [05-phase2-gate](steps/phase-2/05-phase2-gate.md) | done | 54e1bcf |

