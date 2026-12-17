# What was reused

| Thing | Source | Licence | Used for |
|---|---|---|---|
| React 19 | react.dev | MIT | UI |
| Vite 8 (and its static pre-render recipe) | vite.dev | MIT | Build |
| Motion | motion.dev | MIT | In-view detection for the lane chart, simulator and ball |
| Zod | zod.dev | MIT | Schema validation in the reply-checking demo |
| Phosphor Icons | phosphoricons.com | MIT | Every pictogram |
| Jost, Atkinson Hyperlegible Next, JetBrains Mono (Fontsource) | fontsource.org | OFL 1.1 | Type, self-hosted |
| Let's Tweak `literal.mjs`, `source.mjs`, demo arcade | your repo | MIT | The live Tweak demo |
| Ink Skater | your deployment, embedded | yours | The playable game |
| Screenshots of Ink Skater and the learning portfolio | your deployments | yours | Posters |
| impeccable | pbakaus | Apache 2.0 | Design process |
| Vitest, ESLint, Playwright, axe-core | | MIT / MPL 2.0 | Checks only, not shipped |

Full licence texts for shipped code are in `THIRD_PARTY_NOTICES.md`, also served at `/third-party-notices.txt`.

**Original code:** layout and CSS, the chart components, the pipeline and validation illustrations, and a thin in-memory session around the Tweak resolver.

**Considered and left out:** React Flow (the pipeline is a straight line, so figures say more than a node graph), GSAP and Lenis (native scrolling and CSS scroll timelines are enough), React Three Fiber and shaders (nothing in the story is 3D), component kits such as React Bits, Magic UI and Aceternity (their look is the one the brief asked to avoid).
