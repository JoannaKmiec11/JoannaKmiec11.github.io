# CLAUDE.md — working guide for this repo

Joanna Kmiec's Product Manager portfolio. **Static site: plain HTML + CSS + one vanilla-JS
file, no build step.** Served by GitHub Pages from the `main` branch root
(`JoannaKmiec11.github.io`). The Node packages in `package.json` are **dev-only QA checks** —
they are never a runtime dependency of the site.

**Read [`docs/brief.md`](docs/brief.md) first** — it's the team's north star (purpose,
audience, positioning, brand, voice). When a decision is unclear, the brief wins.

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
3. **Staging — review locally:** preview the change with `npm run serve` (http://localhost:8080).
   `brand-designer` / `qa-gate` sanity-check it there: desktop + phone width, light + dark.
4. **Gate locally:** `qa-gate` runs `npm run qa` and reviews the diff → PASS/FAIL (so you don't
   open a failing PR).
5. **Open a PR** into `main`. The **QA GitHub Action** (`.github/workflows/qa.yml`) runs the
   same checks; `main` is protected so the PR can only merge once it's green.
6. **Joanna merges** — that's the approval to go live; nothing merges on its own.
7. **Deploy** (`.github/workflows/deploy.yml`) builds the public site and waits in the
   `github-pages` environment until **Joanna approves the publish** → live.

Ideas that are out of scope for the current change go in [`backlog.html`](backlog.html) — an
**internal** page that is deliberately **not published** to the live site.

### What is and isn't published
The live site is an allowlist assembled by `deploy.yml`: `index.html`, `portfolio.css`,
`case-studies/`, `shared/`, `assets/`, `company-logos/`, `.nojekyll`. Everything else —
`docs/`, `backlog.html`, `CLAUDE.md`, `README.md`, `.claude/`, `scripts/`, `package*.json`,
QA configs — stays in the repo but off the live site. If you add a new top-level public file or
folder, add it to the allowlist in `deploy.yml` or it won't deploy.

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
- `docs/brief.md` — the north-star brief *(internal, not published)*
- `backlog.html` — improvement ideas *(internal, not published)*
- `.claude/agents/` — the team; `.github/workflows/` — QA + deploy; `scripts/` — the QA runner
