# alon-hoffman-site

Alon Hoffman's portfolio. A static, prerendered Vite + React + TypeScript site. No backend, no API keys, no paid services.

## Run

```bash
npm install
npm run dev        # development server
npm run check      # typecheck, lint, tests, production build
npm run preview    # serve the build at http://localhost:4173
```

With `preview` running:

```bash
npm run verify     # drives every demo, runs axe, checks outbound links
npm run shots      # screenshots into docs/screenshots and regenerates public/og.jpg
```

`npm run cv` downloads the public CV from the Google Doc named in `cv/source.json` (it must be shared as "Anyone with the link can view" and contain no phone number or private employer details). `npm run cv:html` is the old offline fallback that renders `cv/cv.html`. The PDF is generated, not committed: run it once locally before `npm run dev`; the deploy workflow runs it for you.

`cv`, `verify` and `shots` use the installed Google Chrome. `verify` also needs the internet (the game is loaded from its own site).

## Edit the content

All wording and facts are in `src/content/`. Components only lay them out.

## Publish (not done yet)

Nothing has been published. When you decide to:

1. Read every word about professional work (`src/content/work.ts`, `about.ts`, `cv/cv.html`), then set `CONTENT_APPROVED = true` in `src/content/site.ts`.
2. Put the site's absolute URL in the `og:image` tag in `index.html`.
3. `npm run check:publish` must pass.
4. Create a GitHub repository, push, choose **Settings → Pages → Source: GitHub Actions**, then run the *Deploy to GitHub Pages* workflow by hand.

Any static host works too: upload `dist/` (Cloudflare Pages, Netlify, Vercel). Asset paths are relative.

## Where things are

| Path | What |
|---|---|
| `src/content/` | All copy and data |
| `src/sim/` | The logic behind the pipeline illustration, unit-tested |
| `src/tweak/` | In-memory wrapper around the Let's Tweak resolver |
| `src/vendor/lets-tweak/` | Unmodified files from the Let's Tweak repo |
| `cv/` | Source of the downloadable CV |
| `docs/` | Creative direction, reuse list, limitations, screenshots |
| `.claude/skills/impeccable/` | The design skill used |
