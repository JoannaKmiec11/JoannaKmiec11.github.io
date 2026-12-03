# Portfolio brief — the team's north star

This is the shared reference for everyone working on the site (human and agents). Read it
before making changes. When a decision is unclear, this brief wins.

## Purpose
A personal portfolio that promotes **Joanna Kmiec as a Product Manager** and showcases her
work. It exists to win conversations — interviews, intros, and opportunities.

## Audience
**Recruiters and companies.** They skim. They decide in seconds whether to keep reading. The
site must let them see **clearly and fast** what Joanna has done, the impact she had, and
whether she fits a role. Write and design for a busy reader on any device.

## Positioning — "show myself from the best angle"
- Lead with **outcomes and impact**, not responsibilities or tool lists.
- Credible and senior: specific numbers, real context, honest framing.
- Confident, not boastful. Evidence does the bragging.
- Every section should answer "so what?" for a hiring reader.

## Brand
Based on the **LinkedIn hero** — keep the site and that profile visually consistent.
- **Palette:** navy/teal "Portfolio Slide Style", with warm sand/terracotta accents. All colours
  come from CSS custom properties in `shared/tokens.css` — **use the tokens, never hardcode**
  (`var(--navy)`, `var(--teal)`, `var(--ink)`, `var(--sand)`, …).
- **Type:** Fraunces (display) + Inter (body), via Google Fonts.
- **Light and dark parity:** `tokens.css` defines both; any new token goes in all three blocks
  (`:root`, the dark `@media`, and `:root[data-theme="dark"]`).

## Voice
First-person Product Manager. Concise, plain, impact-led. No buzzwords or filler.
**UK spelling** throughout (organise, behaviour, programme).

## Success criteria
- A recruiter understands Joanna's value within the first screen.
- Loads fast; images are sized sensibly.
- Accessible: WCAG 2 AA — meaningful `alt`, sane heading order, sufficient contrast.
- Works at phone width (no horizontal scroll) and in light + dark.
- Links and assets all resolve; the CV PDF is available.

## Non-goals
No blog, no backend, no build step, no frameworks. Keep it a fast, hand-authored static site.

## How we work
Branch → review locally (`npm run serve`) → PR → QA gate (`npm run qa`) green → Joanna merges →
deploy → Joanna approves the publish → live. Ideas that are out of scope for the current change
go in `backlog.html`. See `CLAUDE.md` for the full workflow and the agent team.
