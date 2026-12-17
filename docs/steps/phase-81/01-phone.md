# phase-81/01 — The playground on a phone

Links from a post are often opened on a phone. At 390 px the playground's header buttons (Download SVG, Captions, Share, Copy prompt, Listen, GitHub) run off the screen, "Build ▶" breaks onto two lines, and the footer stats wrap mid-item.

## Do
- playground/index.html, phone media query only: the header wraps (or scrolls sideways inside itself) so every control is reachable; Build on one line; the picture above the editor; footer items wrap as whole items (`white-space:nowrap` per item); no horizontal page scroll.
- tools/playground-still.mjs `--phone`: open an example as iPhone 13, check every header control's box is inside the viewport (after scrolling its row if it scrolls), no element wider than the viewport, the stage above the editor; save `out/playground-phone.png`. LOOK at it.
- The desktop still (tools/stills-check.mjs) stays unchanged.

## Out of scope
A phone editor experience beyond layout (virtual keyboard tweaks); other pages.
