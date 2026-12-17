# Known limitations

## Needs you
- Review all professional content before publishing. `npm run check:publish` fails until you do.
- `og:image` is a relative path until the site has a URL, so social previews will not show an image before then.

## The site
- The queue simulator and the reply-checking demo are illustrations with invented data, and say so on the page.
- The Tweak demo runs the real resolver and formatter, but not the agent, its file writes or the discovery step. Its undo and hand-edit handling are a browser re-creation.
- Ink Skater is loaded from your GitHub Pages deployment. If that goes down, the player is blank. On phones the visitor is sent to the full-screen game.
- The game's own shared-levels feature works inside the embed and writes to your Google Sheet, as it does on its own site.
- No analytics and no contact form (no backend by design).
- Checked in Chrome only, at 1440×900 and 390×844. Not tested in Safari, Firefox, on a real phone or with a screen reader. axe reports no violations, which is not a full accessibility audit.

## Found in your repositories (not changed)
- **Ink Skater:** on a fresh clone of `main`, 17 of 169 tests fail (152 pass), including a flip-detection test. The site therefore does not claim a green test suite.
- **lets-unique-tweak:** `LICENSE` says `Copyright (c) 2026 your-name`. Worth fixing before people read the source.
- **lets-unique-tweak:** I ran the unit tests (50 pass, 1 skipped). The integration tests need the lets host and were not run.
