# Phase-190 handoffs

### phase-190/01-release-check — done (fc6dce8)
- What exists: bench/PACK.md from a fresh tarball (73 files, 166.0 KB, 10/10 checks); docs/launch/RELEASE.md (owner checklist: before, publish, one tag, social preview, where each launch text goes, agent follow-up).
- Found and fixed: GitHub CI red since 2026-12-17 (ffmpeg-less test job) and Pages failing since dns (WebP budget) and cancelled by every next push (cancel-in-progress now false). Media checked locally for the 9 newest scenes (all WebP under 1.5 MB).
- Decision: one release tag recommended, not one per past version (owner's call). Routine: after pushing, check the GitHub `ci` run too.
- Next step will use: README top, docs/launch/*.md, tools/readme-numbers.mjs. Left: confirm Pages green and media online after this push.
