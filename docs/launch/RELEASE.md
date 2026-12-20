# Release checklist (owner)

The release is the owner's step ([phase-5/04](../steps/phase-5/04-release.md)). Everything below the line "Agent" is done by the agent after the owner says the package is out. Run the steps in order; each one says how to see that it worked.

## Before

1. GitHub CI and Pages are green on the last commit of `main` (Actions tab: `ci` and `pages`). The scene media must be online: https://muskec06.github.io/tinyreel/media/binary-count.jpg answers with a picture.
2. `npm whoami` shows the account that will own the package (`npm login` if not). The name `tinyreel` was free on 2026-12-16; `npm view tinyreel` should still say it is not found.
3. In a clean clone of `main`: `npm ci && npm test` and `node tools/pack-check.mjs` (installs the tarball in an empty folder and runs the CLI and the MCP server; bench/PACK.md has the last result).

## Publish

4. `npm publish` from the clean clone (the `files` list in package.json decides what goes in: 73 files, about 166 KB). Check: `npm view tinyreel version` shows the version in package.json.
5. One git tag for this release, with the CHANGELOG entries as its notes:
   `git tag -a v$(node -p "require('./package.json').version") -m "tinyreel $(node -p "require('./package.json').version")" && git push origin --tags`
   Tagging every past version (v0.2.0 …) is possible but not needed; the CHANGELOG already keeps them. Then create a GitHub release from the tag (Releases → Draft a new release), pasting the top CHANGELOG section.
6. GitHub repository settings → Social preview: upload docs/social-preview.png.

## Tell people

7. Post the launch texts, one place each, a few hours apart so questions can be answered:
   - Hacker News, "Show HN": docs/launch/show-hn.md
   - r/LocalLLaMA: docs/launch/reddit-localllama.md
   - r/webdev: docs/launch/reddit-webdev.md
   - LinkedIn: docs/launch/linkedin.md
   Their numbers are checked against the tools (`node tools/readme-numbers.mjs --check`), so they are true on the day they are posted.

## Agent, right after publishing

8. README quick start: `npx tinyreel build scene.reel` beside the clone instructions; MCP config `npx -y -p tinyreel tinyreel-mcp` (there is no separate `tinyreel-mcp` package).
9. STATUS: phase-5/04 done, with the published version.
