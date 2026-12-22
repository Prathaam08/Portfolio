# Pratham More — Portfolio

Personal portfolio of **Pratham More**, an Information Technology engineering
student (B.E. 2022–2026, A.C. Patil College of Engineering) and aspiring
software developer interested in web development and AI/ML.

Live site: https://pratham-portfolio-08.onrender.com/

## Sections

- **Hero** — introduction, rotating roles, resume download, GitHub/LinkedIn
- **About** — background, approach, and highlight cards
- **Skills** — categorized by languages, frontend, backend, databases, AI/ML & data, tools
- **Developer Dashboard** — live GitHub data (repos, followers, stars, languages,
  recent repositories) from the public GitHub API, cached 1 hour in
  `localStorage`, with loading skeletons and a graceful fallback
- **Projects** — 9 real projects with category filters and per-project
  **case-study dialogs** (problem, solution, architecture, challenges,
  future work); shareable via `?project=<id>`
- **Experience & Journey** — education timeline, including the 2025 Oracle OCI certifications
- **Certificates** — 12 certificates with in-page PDF preview
- **Resume Hub** — summary, download, and preview of `assets/resume/Pratham_Resume.pdf`
- **Contact** — validated form posting to the existing Formspree endpoint
  (`xgvoakda`), with a honeypot spam trap and inline status messages

## Tech

Static site — no build step, no framework, no backend.

- HTML5 (semantic), CSS3 (custom design system in `assets/css/style.css`), vanilla JavaScript
- `assets/js/projects.js` — project data + case studies (sourced from each repo's README)
- `assets/js/github-dashboard.js` — GitHub API integration (no token required)
- `assets/js/main.js` — navigation, scroll-spy, reveal animations, dialogs, form handling
- Inter + Space Grotesk (Google Fonts), Font Awesome icons

## Run locally

```bash
python -m http.server 4173
# then open http://localhost:4173
```

Or just open `index.html` — everything except the GitHub dashboard's
live fetch works from `file://` too; the dashboard falls back gracefully.

## Notes

- Accessibility: skip link, focus-visible styles, `prefers-reduced-motion`
  support, keyboard-operable dialogs (`<dialog>`), ARIA states on nav/filters/form.
- SEO: canonical URL, Open Graph/Twitter cards, JSON-LD `Person`, `robots.txt`,
  `sitemap.xml`, SVG favicon.
- The GitHub dashboard never embeds a token; contribution graphs are not
  exposed by GitHub's public REST API, so recent activity is shown via
  recently updated repositories instead of a fabricated chart.

Created by Pratham More · morepratham48@gmail.com
