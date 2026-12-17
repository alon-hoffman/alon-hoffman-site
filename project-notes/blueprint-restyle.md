# Blueprint restyle and redacted work section

- **Phase:** Delivered
- **Kind:** Change to existing system
- **Last updated:** 2026-12-17
- **Folder:** C:\Users\Alon\Desktop\Claude projects\alon-hoffman-site

## The idea, in Alon's words

Work copy "reads weird and does not look good / not inviting". Wants a redacted-file style: "censored ... crossed out (but no words)", only legal-concern items wiped out, "the rest will be worded again" in regular explainable text. Also wants the look of a reference screenshot (blueprint / "SYSTEM_ARCHITECT REV 4.0.1" header, ruled grid, bold name + outlined second line, orange accent, mono labels, concentric-circle schematic, dark "PART 01 / ACTIVE SCHEMATICS" band, MODULE_A/B/C cards, "TITLE BLOCK" footer with REPO / IN) instead of the current look.

## Existing system

- Static prerendered Vite + React 19 + TypeScript site, Motion, Phosphor icons, Zod. Fonts: Jost, Atkinson Hyperlegible Next, JetBrains Mono. Not a git repository.
- Copy lives in `src/content/` (site, about, work, projects, tweakDemo, validationDemo). Layout in `src/App.tsx` (single file, no `sections/` content) and `src/styles/site.css` (~211 lines, "wall charts" direction: saturated colour fields per chapter).
- Reusable: all content files, demos (`Simulator`, `GateDemo`, `LaneChart`, `TweakDemo`, `SkaterPlayer`, `Timeline`), tests (`tests/*.test.ts`), scripts (`verify` runs axe + link checks, `shots`, `cv`, `check:publish`).
- Conventions: README says all wording in `src/content/`; `work.ts` currently forbids product names, figures, mechanisms, architecture; `CONTENT_APPROVED` gate in `site.ts` stays false until Alon reads work copy.
- `docs/CREATIVE_DIRECTION.md` documents the old "wall charts" direction and the impeccable skill used (`.claude/skills/impeccable`).

## Answers so far

| # | Question | Answer | Date |
|---|----------|--------|------|
| 1 | Reference look | Screenshot of blueprint style; "I like this version better", replace the current one | 2026-12-17 |
| 3 | Perfect Ads: what is redacted | Bars: company/product name, and the output (what is generated and where it is sent: "content for ▮▮▮ sent to ▮▮▮"). Numbers are OK to show (10,000 keywords, ~80,000 tasks, 24h to ~1.5h). Tech names not discussed; proposed: visible (confirm at Define) | 2026-12-17 |
| 4 | Rule Center redaction | Same treatment as Perfect Ads (bars: product name, data it runs on, what it triggers downstream). Numbers: none given; leave out unless he adds some | 2026-12-17 |
| 5 | Design decisions | Alon trusts me; do not ask design questions | 2026-12-17 |
| 6 | Perfect Ads bottleneck/mechanism | "Don't go into it": no mechanism detail; write only what the brief states (problem class, areas of work, numbers) | 2026-12-17 |
| 2 | Work copy style | Redacted-file look: blacked bars with no text, only legally sensitive words; rest rewritten in plain explainable text | 2026-12-17 |

## Waiting on Alon

(empty)

## Agreed scope

- **Will do:** replace the wall-charts look with the blueprint look (header bar, ruled grid, ALON solid / HOFFMAN outlined, orange accent, mono labels, concentric-circle panel, dark PART bands, module cards, TITLE BLOCK footer). Restyle every existing section and demo to match. Rewrite `work.ts` as redacted-file case studies for Perfect Ads and Rule Center: plain text, with solid black bars (no text) over the product name, what is generated/sent/evaluated and downstream destinations. Numbers shown (10,000 keywords, ~80,000 tasks, 24h to ~1.5h). Tech names shown. Update CV only if it quotes the same copy. Update docs/CREATIVE_DIRECTION.md.
- **Won't do:** invent mechanisms or titles; publish; flip `CONTENT_APPROVED`; change Alon's repos; add Rule Center numbers; rebuild demos or Ink Skater.
- **Defaults chosen for Alon:** header/labels use real facts, not the template's titles; bars are CSS (no JS), exposed to screen readers as "redacted" text; no new dependencies; tech names visible.
- **Setup and storage:** existing Vite/React/CSS, no changes.
- **Change boundary:** may change `src/App.tsx`, `src/styles/`, `src/components/*` styling, `src/content/work.ts`, docs. Must not change: demo logic (`src/sim`, `src/validation`, `src/tweak`, `src/vendor`), tests' behaviour, `CONTENT_APPROVED=false`.

## Acceptance examples

| # | Given | When | Expect | Kind | Result |
|---|-------|------|--------|------|--------|
| E1 | Built site | Open the home page desktop | Hero shows ALON solid, HOFFMAN outlined, orange role label, circle panel, ruled-grid background, dark PART band | main | not run |
| E2 | Work section | Read Perfect Ads | Product name and what is generated/sent are black bars with no visible text; 10,000, 80,000, 24 hours, 1.5 hours are readable | main | not run |
| E3 | Work section | Read Rule Center | Same bars; concepts (predicates, validation, scheduling, priority, idempotency) readable | main | not run |
| E4 | Screen reader/copy text | Select a bar | Reads/copies as "redacted", not the hidden words (no real words are in the DOM) | main | not run |
| E5 | Existing demos | Use worker slider, gate demo, Tweak demo, Skater player | All still work as before | regression | not run |
| E6 | Phone width 375px | Scroll the page | No horizontal scroll, bars and cards wrap | main | not run |
| E7 | Reduced motion on | Load the page | No animation | main | not run |
| E8 | Any command | `npm run check` and `npm run verify` | Pass (axe clean, links ok) | main | not run |
| E9 | Footer | View TITLE BLOCK | Real GitHub, LinkedIn, CV and email links | main | not run |
| E10 | `site.ts` | `npm run check:publish` | Still refuses publication until CONTENT_APPROVED is true | failure | not run |

## Baseline

- **Work in progress found before we started:** not a git repo; none detectable.
- **Checks before any change:** to be recorded (`npm run check`) before editing.

## Decisions and scope changes

- 2026-12-17 Not a git repo, so no stash/reset concerns; I will back up `src/` and `docs/` to the scratchpad before editing - routine.

## Running it

- **Started with:** `npm run build` then an existing `vite preview` (another session's, PID 32832) already serving `dist/` at port 4173. To start your own: `npm run preview`.
- **Access:** http://localhost:4173/

## Review results

- **Cleanup:** 1 round. Critic: opus (separate agent), 14 findings. Judge and fixer ran inline (no separate agents), disclosed.
  - Fixed: F1 grid hidden by solid paper, F3 hero label moved to content and reworded to match HERO.role, F4 unsupported sentences (removed "model writes the check...", "when two rules disagree", "Built to fail safely", FILE_B tools line, "Slow calls"), F5 forced-colours bars, F7 og.jpg rebuilt, F8 favicon and theme-color, F9 nav bullet alt text, F10 footer link labels (GITHUB, LINKEDIN), F11 h1 space, F12 orange contrast on chart icons, F13 header gap, wide-screen header, "AI-powered" wrap, F14 docs.
  - Rejected: F6 (bars copy as nothing; screen readers read "redacted").
  - Deferred to Alon: F2 (Exon Media named in timeline and CV while company name is redacted in the files), "How: bars" line in FILE_A outcome, whether "My part" attribution wording is accurate, "Built to fail safely"/"Trade-offs I weigh" (old copy, approve or cut), other decorative labels in `SHEET` (site.ts).
- **Checks:** typecheck, lint, 13 tests, build, axe (desktop and mobile, 0 violations), link check all pass. LinkedIn 999 is a bot block.
- **Independent user test (sonnet, separate agent):** all 5 areas pass (look, redaction, demos, 375px and 768px, keyboard). One defect, pre-existing and unrelated (TweakDemo.tsx is unchanged from the backup): after "Edit gravity by hand" the gravity slider does not follow the hand-edited value and highlight marks are off by one character. Cosmetic: dangling " ·" after the title bar; footer LinkedIn label fixed afterwards.

## Decisions for Alon after delivery

- [ ] Employer name "Exon Media" is still visible in the timeline and CV. Redact it too? Recommended: decide before publishing.
- [ ] Keep the "How: ▮▮▮" redacted line in FILE_A?
