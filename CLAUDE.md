# CLAUDE.md — working guide for this repo

Joanna Kmiec's Product Manager portfolio. **Static site: plain HTML + CSS + one vanilla-JS
file, no build step.** Served by GitHub Pages from the `main` branch root
(`JoannaKmiec11.github.io`). The Node packages in `package.json` are **dev-only QA checks** —
they are never a runtime dependency of the site.

## Golden rules
- **Never commit or push directly to `main`.** `main` is the live site. All work lands via a
  pull request that passes the QA gate.
- **No build step.** Don't add bundlers, frameworks, or transpilers. Edit HTML/CSS/JS directly.
- **Use design tokens, not literal values.** Colours, radii, shadows, and spacing live as CSS
  custom properties in `shared/tokens.css`. Reference `var(--navy)`, `var(--radius)`,
  `var(--gutter)`, etc. If a new value is genuinely needed, add a token — in all three blocks
  of `tokens.css` (`:root`, the dark `@media`, and `:root[data-theme="dark"]`).
- **UK spelling** in all copy (organise, behaviour, programme).
- Reuse `shared/base.css` and `shared/lightbox.js`; don't duplicate them.

## The team (subagents in `.claude/agents/`)
The main session acts as tech-lead and routes each task to the right specialist:

| Agent | Use for |
|-------|---------|
| `frontend-builder` | Implements HTML/CSS/JS changes — the one that edits files. |
| `content-editor` | Copy, case-study narrative, CV wording, tone and clarity. |
| `brand-designer` | Visual/brand consistency, layout, typography, colour, responsive, dark mode. |
| `qa-gate` | Pre-deploy gatekeeper — runs `npm run qa`, reviews the diff, returns PASS/FAIL. Reviews only, never edits. |

## Workflow — change → deploy
1. **Branch** off `main` (`git checkout -b <topic>`).
2. **Build & refine:** `frontend-builder` implements; `content-editor` and `brand-designer`
   refine copy and visuals as needed.
3. **Gate locally:** `qa-gate` runs `npm run qa` and reviews the diff → PASS/FAIL (so you don't
   open a failing PR).
4. **Open a PR** into `main`. The **QA GitHub Action** (`.github/workflows/qa.yml`) runs the
   same checks; `main` is protected so the PR can only merge once it's green.
5. **Merge** → GitHub Pages deploys automatically.

## Commands
```
npm install          # install dev QA tooling (first time)
npm run serve        # preview at http://localhost:8080  (or: python -m http.server 8000)
npm run qa           # HTML validation + link check + accessibility (what CI runs)
```
Individual checks: `npm run qa:html`, `npm run qa:links`, `npm run qa:a11y`.

## Layout
- `index.html` — landing page
- `case-studies/` — one HTML page per case study
- `shared/` — `tokens.css`, `base.css`, `lightbox.js`, shared assets
- `assets/` — images, diagrams, and the CV PDF
