# phase-2/03 — Icons and small images

## Goal
Recognisable objects (phone, server, person, check) without the model drawing paths by hand.

## Do
- `icon id x,y name size=` from a small built-in set (about 40 icons, own drawings or a permissive set:
  check license, MIT/ISC/CC0 only, credit in NOTICE). Only used icons are embedded.
- `image id x,y WxH "file.png"`: embedded as data URI, size warning above 50 KB.
- SYSTEM_PROMPT: list icon names compactly; test token cost stays under 1,300.

## Done when
- A scene using icons builds; still checked; tests; bench unchanged or better.

## Out of scope
Bitmap filters, 3D.
