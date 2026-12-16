# tinyreel — project plan

Grep the section you need; do not read top to bottom.

## 1. Goal
The most token-efficient way for an AI model to make a short narrated video, kept as one
editable, diffable text file (SVG). Public showcase for the owner: stars, talks, consulting.

## 2. Audience
- AI agents and their users who need explainers, product demos, data stories, jingles.
- Developers who want video in git: reviewable diffs, CI-built media, no binary assets.

## 3. Pillars
1. Few tokens: a scene in ~600 tokens; guide under 1,300 tokens.
2. One file: picture, motion, subtitles, sound and player in one SVG that opens anywhere.
3. Editable sound: codeaudio (spec/CODEAUDIO.md), decoded identically in Node and browsers.
4. Honest numbers: every claim reproducible by a script.

## 4. Scenario backlog (rated by showcase value and effort)
| scenario | value | effort | phase |
|---|---|---|---|
| Better voice (neural local TTS) | high | mid | 1 |
| Encoder quality presets + transient handling | mid | mid | 1 |
| CI renders every example to MP4; README hero video | high | low | 1 |
| Launch kit (HN / Reddit / LinkedIn texts, social image) | high | low | 1 |
| Multilingual: voice + subtitles per language | high | mid | 2 |
| Code typing / terminal scenes (`type` command) | high | low | 2 |
| Icons and small images | mid | mid | 2 |
| LLM eval: models write scenes from prompts (errors, tokens) | high | mid | 2 |
| MCP server: `tinyreel_build` tool for Claude and others | high | mid | 3 |
| 3D shots via tinythree | mid | high | 3 |
| Music: chords, drums, simple mixer | mid | mid | 3 |

## 5. Phases
- Phase 0 — Foundation (done): compiler, codec, player, CLI, renderer, 5 scenes, playground, CI, Pages.
- Phase 1 — Launch quality: 01 neural voice backend · 02 encoder presets and quality metric · 03 CI MP4 gallery and hero video · 04 gate: launch kit, v0.2.0.
- Phase 2 — Scenarios: 01 multilingual voice and subtitles · 02 `type` command for code/terminal scenes · 03 icons and images · 04 LLM eval harness · 05 gate.
- Phase 3 — Integrations: 01 MCP server · 02 tinythree 3D shots · 03 music upgrades · 04 gate.
