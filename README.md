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

Changes are made on a branch and land via a pull request. A GitHub Action runs `npm run qa`
on every PR to `main`, and `main` is protected so nothing deploys without passing. See
`CLAUDE.md` for the full workflow and the agent "team".

## Deployment

Hosted on GitHub Pages from the `main` branch root. Pushing a merged PR to `main` publishes
the site automatically.
