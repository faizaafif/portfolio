# faiza: portfolio

**Live:** [faiza-portfolio-orpin.vercel.app](https://faiza-portfolio-orpin.vercel.app/) · [Recruiter mode](https://faiza-portfolio-orpin.vercel.app/?mode=recruiter)

A portfolio built as a small desktop OS. The page has a wallpaper, desktop icons, draggable windows, a taskbar and a start menu. **Recruiter mode** gives the short version in one window.

Built with Next.js 15 (App Router, static export), React 19, TypeScript, Tailwind CSS 3, Zustand and Framer Motion.

## Run locally

```sh
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

| Script | What it does |
|---|---|
| `npm run build` | Static export to `out/` |
| `npm start` | Serve `out/` (run `build` first) |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run format` / `format:check` | Prettier |

Deep links:
- `/?mode=recruiter` opens Recruiter mode.
- `/?app=<name>` opens one app, for example `?app=ugao`, `?app=skills` or `?app=resume`. The full list is `DEEP_LINKS` in `lib/apps.ts`.

## Deploy (Vercel)

Live at https://faiza-portfolio-orpin.vercel.app/. Every push to `main` redeploys it.

1. Import the repo on vercel.com. The Next.js preset works as is, and the build writes to `out/`.
2. Optionally set `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) so the Open Graph URLs use your custom domain. Without it, the build uses Vercel's production URL.

## Where things live

| Path | What |
|---|---|
| `lib/content.ts` | **All copy**: profile, projects, case studies, skills, about, resume, contact, quiz, recruiter cards |
| `lib/apps.ts` | App registry (titles, window sizes, icons), desktop icons, start-menu items, deep links |
| `lib/windowStore.ts` | Window manager (Zustand): open, focus, minimise, maximise, move, cascade placement |
| `components/desktop/` | Wallpaper, icons, taskbar, start menu, clock, toasts |
| `components/window/` | Window chrome (drag, buttons, focus handling) and lazy app loading |
| `components/apps/` | One component per app (Welcome, Projects, README/case study, Terminal, Skills globe, About, Resume, Contact, Play, Recruiter) |
| `components/SeoContent.tsx` | Hidden, server-rendered text version of the site for crawlers and screen readers |
| `public/` | `resume.pdf`, `og.png` (1200×630 social preview) |

Text conventions in `content.ts`:
- `**bold**` renders bold.
- `[anything]` renders as a visible violet placeholder, so you can spot missing facts on the page.

## Still to fill

These placeholders are in `lib/content.ts`. Search for `[` to find them:

- **Ugao**:
  - `[ms]`: inference time per image.
  - `[timeline]`.
  - `[live demo URL]`.
  - The demo GIF: add `public/ugao-demo.gif`, then set `demo.ready: true`.
- **Smart Desk**: `[team]`, the reasons behind key decisions, results, learnings.
- `profile.domain`: the domain, once you have one.

The LeetCode numbers (120 solved: 85 / 31 / 4) are typed in by hand. Update them in `cpStats` and the recruiter card when they change. Ugao and BMC facts come from `public/resume.pdf`; if the resume changes, update `content.ts` to match.

## Adding a project

1. Add an entry to `projects` in `lib/content.ts`, with an optional `caseStudy`.
2. Add `readme-<id>` and `case-<id>` to `AppId` and `APPS` in `lib/apps.ts`, and register them in `components/window/appComponents.tsx`.
