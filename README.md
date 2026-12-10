# faiza.afif: portfolio

Static site built from a private spec (`PORTFOLIO_SPEC.md`, kept locally and not in the repo). Plain HTML, CSS and vanilla JS, with no build step.

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
npx serve .
# or
python -m http.server 8000
```

## Structure

| Path | What |
|---|---|
| `index.html` | Single page: nav, hero, skills globe, work, experience, writing, contact, recruiter mode (`#recruiter`) |
| `css/styles.css` | Design tokens (spec §2) and all page sections |
| `css/case.css` | Case-study template (spec §5) |
| `js/main.js` | Mobile menu and recruiter-mode toggle (state kept in the URL hash) |
| `js/globe.js` | Skills globe: Fibonacci sphere, drag and momentum, idle float, keyboard, reduced motion |
| `work/*.html` | One case study per project |
| `assets/` | Favicon and `resume.pdf`; add `og-image.png` here |

## Still to fill (spec §7)

Placeholders appear on the page as violet mono text in `[brackets]`, and TODO notes appear in dashed violet boxes on the case-study pages. To find them all:

```sh
grep -rn "\[" --include=*.html .
```

- `[domain]` in the meta tags, plus `assets/og-image.png` (1200×630)
- Ugao: test accuracy, ms per image, dataset size, team, timeline, demo GIF, live demo URL
- Smart Desk: team, confirm the diagram and that every name is public
- Case-study write-ups: problem, decisions, results, learnings
- LeetCode numbers (120 solved: 85 / 31 / 4) are hard-coded from the public profile as of Dec 2026; update them in `index.html` when they change

## Adding a project

1. Add an `<article class="card">` inside `.work-grid` in `index.html` and update the `01 — 03` counter.
2. Copy `work/ugao.html` to `work/<project>.html` and fix the "Next case study" links so they form a loop.

## Hidden sections

- **Writing** (`#writing` in `index.html`) has the `hidden` attribute. To show it, remove that attribute and add the nav link back.
