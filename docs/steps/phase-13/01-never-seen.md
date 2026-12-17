# phase-13/01 — A shape that is never seen

## Goal
Phase 12 found two silent mistakes (hide-then-show, op=0 + fade-in) by reading answers. A shape that is never visible during the reel is almost always a mistake, and the compiler can tell.

## Do
- Per shape, on a 0.1 s grid with emptyPoster's level model (op=, fade, scale, show/hide, parts, `in=` parents): never above 0.02 → warning `line N: "id" is never visible …` with the reason (op=, a fade that never rises, hidden by a parent). Skip shapes used only as parents or clip/mask sources if those exist.
- Count over saved answers (`warning-counts`, new kind `never-seen`); read the hits and fix further patterns if one is common. Test; gallery byte-identical.

## Out of scope
Shapes covered by other shapes or off-frame (other checks).
