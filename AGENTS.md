# Portfolio working rules

## Source of truth

This repository is Laura Mujica's personal portfolio. Before creating or updating a page, inspect the actual HTML, CSS and JavaScript of the most relevant existing page on the target branch. Review the computed cascade, including inline refinements and responsive overrides; do not rely on an isolated early CSS declaration.

- For portfolio pages: `css/styles.css`, `js/main.js`, `index.html`, `pages/about/index.html`, `pages/services/index.html`, `pages/projects/index.html`, and `pages/contact/index.html`.
- For case studies: `css/case-study.css`, `css/project-mobile-nav.css`, `css/project-back-to-top.css`, their corresponding scripts and the individual project stylesheets. Preserve each project's approved identity.
- `design-system/index.html` is an accessibility proposal for review, not an approved replacement for the live design.

Reuse existing classes and markup before introducing variants. Copy the relevant component structure and use its existing styles and scripts. Keep page-specific CSS scoped; do not alter global styles to repair a single page without Laura's approval.

## Visual hierarchy and components

- Use the existing Syne heading and Inter body system, CSS color variables (pink, yellow, white and existing opacity levels), noise canvas and selection treatment. Do not introduce unapproved fonts, colors or decorative styles.
- Portfolio H1: `.page-title` with the final scale used by About, Services and Projects: `clamp(2rem,6vw,2.7rem)`, line height 1.05. Use a single H1. Secondary section headings should follow the Services section scale (`clamp(1.25rem,2.8vw,1.55rem)`); individual card titles follow `.svc-name` or the appropriate existing component. Do not create oversized display headings.
- Eyebrows: use `.page-eyebrow` (including its yellow rule, existing letter spacing, color and spacing), not a separately invented label. Include one only when it conveys useful information.
- Use `.page-inner` and its responsive padding for standard portfolio layouts; use `.case-container` for case studies. Use `.section-divider`, existing grid/card gaps, color tokens, radius and padding conventions. Avoid decorative pills, redundant labels, disproportionate spacing and new card styles unless approved.
- Use the original `.site-nav` / `.home-nav`, `.desktop-nav`, burger and menu overlay structure for portfolio pages; use the existing case study navigation for case studies. Anchor destinations can change to fit a standalone presentation while keeping its appearance and behavior. Reuse the corresponding footer classes, buttons and return-to-top control; maintain accessible focus and keyboard behavior.
- Keep text readable on mobile. Respect the existing breakpoints; ensure images maintain aspect ratio, no horizontal overflow or mid-word breaks, and no overlaps at narrow widths.

## Content and review

- Laura directs visual and content decisions. Do not change previously approved copy, structure, assets, or identity without approval. Do not invent metrics, experience, client work, or artwork. Use the original selected assets without redesigning them. No filler copy or temporary-product explanations in the visible UI.
- Start by reviewing existing components; implement agreed changes, verify they render at desktop and mobile widths, then report the result and any limitations. Preserve the current URL and existing functionality. If visual verification is unavailable, state that clearly. Prefer headless/local visual checks; avoid showing the ChatGPT browser unless necessary.
- Keep changes isolated to the authorized branch and paths. Do not merge or modify `main` without direct instructions. Do not publish to a different service or URL without approval.

## Steno interview showcase

- Work on branch `steno_interview-showcase`, under `presentations/steno-interview/`. GitHub Pages serves this branch. The original `pages/steno-interview/` URL redirects to the presentation. Do not use Firebase or Vercel.
- Use relative repository asset paths (the site is hosted under `/lauramujica/`); links to the live portfolio can use its canonical URLs.
- The showcase is an English interview aid dated December 22, 2026. Keep the approved order: Introduction, La Fábrica, Usados Copados, footer. For La Fábrica, use only Laura's selected rebranding pieces in the approved order. Reuse the original Usados Copados case study and Figma file as evidence.
