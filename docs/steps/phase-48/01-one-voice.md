# phase-48/01 — One voice per language in the gallery

Before phase 46 the countdown was built with an espeak-ng voice name while every other English scene used Piper LJSpeech.

## Do
- tools/svg-check.mjs: collect the voice of every gallery voice track by its `lang`; a language with more than one voice is a failure naming the scenes. A test.

## Out of scope
Changing any voice.
