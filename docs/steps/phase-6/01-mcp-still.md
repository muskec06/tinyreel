# phase-6/01 — MCP: let the agent look

## Goal
An agent using `tinyreel-mcp` can see a frame of what it built, so it fixes overlaps without a human.

## Do
- Tool `tinyreel_still` {file, t}: renders one frame to PNG with the Chrome the renderer already finds; returns it as MCP image content. No Chrome → a clear text error naming CHROME_PATH.
- Test with a fake renderer (no browser in unit tests); tools/mcp-demo.mjs shows build → still → fix.

## Done when
- e2e run in this container returns a PNG; tests; check.sh green.

## Out of scope
Video output over MCP.
