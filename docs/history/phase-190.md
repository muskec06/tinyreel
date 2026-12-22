# Phase-190 handoffs

### phase-190/01-release-check — done (fc6dce8)
- What exists: bench/PACK.md from a fresh tarball (73 files, 166.0 KB, 10/10 checks); docs/launch/RELEASE.md (owner checklist: before, publish, one tag, social preview, where each launch text goes, agent follow-up).
- Found and fixed: GitHub CI red since 2026-12-17 (ffmpeg-less test job) and Pages failing since dns (WebP budget) and cancelled by every next push (cancel-in-progress now false). Media checked locally for the 9 newest scenes (all WebP under 1.5 MB).
- Decision: one release tag recommended, not one per past version (owner's call). Routine: after pushing, check the GitHub `ci` run too.
- Next step will use: README top, docs/launch/*.md, tools/readme-numbers.mjs. Left: confirm Pages green and media online after this push.

### phase-190/02-first-screen — done (c6e364a)
- What exists: README "Six scenes, one file each" (seasons, neural-net, dns, supply-demand, doppler, agent-edit) above Overview, with a two-line clone+build; docs/launch/{show-hn,linkedin,reddit-*}.md lead with the same six MP4 links; test/first-screen.test.js keeps all of them in step.
- Picked by range and by a still grid (one per field); the full gallery stays below unchanged.
- Next step will use: phase-190/03 gate (0.191.0, release candidate).
- Open/Left: confirm Pages built the media for the newest scenes (dns, neural-net, binary-count …) so the first-screen posters load.

### phase-190/03-phase190-gate — done (5d82598)
- What exists: report docs/reports/2026-12-20-phase-190.md, 0.191.0 (release candidate), phase-191 step files (install check, first feedback, gate).
- The release waits only for the owner: docs/launch/RELEASE.md, phase-5/04. Phase 191 starts after `npm view tinyreel version` shows it.
- Next step will use: npm, README/AGENTS.md quick starts. Left: none for the agent until the owner publishes.
