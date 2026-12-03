# Joanna Kmiec — Product Manager portfolio

Static portfolio site. Plain HTML and CSS, no build step.

## Run locally

From this folder:

```
python -m http.server 8000
```

Then open http://localhost:8000/

## Structure

- `index.html` — landing page
- `case-studies/` — one page per case study
- `shared/` — brand tokens, base styles, logos
- `assets/` — images, diagrams and the CV

## Development & QA

The site has no build step. A small dev-only Node setup provides quality checks:

```
npm install      # first time
npm run serve    # preview at http://localhost:8080
npm run qa       # HTML validation + link check + accessibility (WCAG 2 AA)
```

Changes are made on a branch, reviewed locally (`npm run serve`), and land via a pull request.
A GitHub Action runs `npm run qa` on every PR to `main`, and `main` is protected so nothing
merges without passing. See `CLAUDE.md` for the full workflow, the agent "team", and
`docs/brief.md` for the project brief. Internal notes live in `backlog.html` (not published).

## Deployment

Hosted on GitHub Pages via a GitHub Actions workflow (`.github/workflows/deploy.yml`). On merge
to `main` it publishes an allowlist of the public site files only — internal files (`docs/`,
`backlog.html`, `CLAUDE.md`, tooling) are kept off the live site. The publish waits for manual
approval in the `github-pages` environment before going live.

> Pages source must be set to **GitHub Actions** (Settings → Pages → Source).
