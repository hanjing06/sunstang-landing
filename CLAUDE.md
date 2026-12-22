# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## What this is

Public site for Western Sunstang, a student solar car team. Goals: community engagement, sponsorship, and onboarding students to every subteam. Leadership turns over every season, so the repo is built so that **routine updates only touch `/content` and `/public`**, never page code.

Stack: Next.js 16 (App Router, all routes static), React 19, TypeScript, Tailwind CSS v4, Motion (`motion/react`), GSAP + ScrollTrigger (home scroll story), Three.js (home intro and the subteam ring, loaded on demand).

## Commands

```bash
npm run dev          # local dev server
npm run lint         # eslint
npm run typecheck    # tsc --noEmit (run `npx next typegen` first if PageProps is missing)
npm run build        # production build; also catches bad content data
npm run check        # lint + typecheck + build — run before every commit
npm run start        # serve the production build
npm run smoke        # route/header smoke tests against a running server (SMOKE_BASE_URL, default :3000)
```

There is no unit test suite; `npm run check` plus `npm run smoke` is the verification gate.

## Architecture

Content and presentation are split on purpose:

- `content/` — **all** editable data as typed TS: `site.ts` (season, links, stats), `leads.ts` (roster), `sponsors.ts` (sponsors, tiers, packages), `screens.ts` (loading screen and 404), `subsystems/<slug>.ts` (one file per subteam). Shapes live in `content/types.ts`.
- `app/` — routes that only read from `content/`. `app/subsystems/[slug]` is generated from `content/subsystems/index.ts` via `generateStaticParams` with `dynamicParams = false`, so a subsystem page exists iff it is in that list. `sitemap.ts` is derived the same way.
- `lib/seo.ts` — search and share metadata: site defaults, `pageMetadata()` for each page, and the Organization JSON-LD.
- `components/` — presentational pieces grouped by area (`layout`, `ui`, `subsystem`, `people`). Server components by default; only `navbar`, `scroll-damper`, `page-transition`, `reveal`, `intro`, `team-story`, `subteam-ring`, `sponsor-carousel` and `sponsor-form` are client components.
- Leads link to subsystem pages through `Lead.subsystems` (slugs); `leadsFor(slug)` in `content/leads.ts` drives the "Meet the leads" section on each subsystem page.
- **3D:** never generate procedural or placeholder models. Only show a real CAD export from the team, as a `.glb` in `public/models/` (export steps are in `public/models/CLAUDE.md`).
- **Home intro ("Loading Icarus"):** `components/intro/` with config in `content/intro.ts`. It is off while `intro.model` is null. An inline script in `app/layout.tsx` decides before first paint whether it plays (home page, first visit this session, motion allowed). The intro builds the CAD part by part, drives it at the camera, and floods into the hero through the headlights.

## Design system (editorial, built for hype)

The look is deliberate. Keep to these rules unless the user changes them:

- **One typeface:** Jost (a free Futura-style geometric sans; the team wanted Futura but has no web licence), loaded in `app/layout.tsx`. Headlines use the `.display` class (uppercase, tight leading). Weight steps down by level: `h1.display` 700, `h2.display` 600, `h3` and every other display line 500. Jost is wide, so huge headlines are sized in `vw` with a capped size at `2xl`, so that the longest single word (e.g. "AERODYNAMICS") fits at every width. Don't add a second font.
- **No** eyebrow labels above headings, cream or beige backgrounds, italic headlines, gradients or glows (on text or anywhere else), sparkle icons, or content boxed into cards.
- **Texture** comes only from the team's CAD drawing via `CarSketch` (side view on dark bands, plan on light), static and faint. No grain, noise, airbrush or scroll-linked motion on it.
- **Structure** comes from hairline rules (`border-line` / `border-line-dark`), full-bleed bands (`Section tone="light|dark|sun"`), numbered index rows and full-bleed photos.
- **Colour** is OKLCH only, as tokens in `app/globals.css` (`paper`, `ink`, `muted`, `muted-dark`, `line`, `purple`, `sun`…). To fix contrast, change L only. `sun` is a fill on light backgrounds (ink text on it) and text only on `ink`.
- **Interaction polish** follows the make-interfaces-feel-better rules:
  - CTAs press to `scale-[0.96]` (motion-safe only).
  - Transitions list their properties (never `transition-all`).
  - Hover lives in Tailwind's hover-guarded variants.
  - Photos use the `.photo` outline class.
  - Scroll reveals are a single 400ms, 12px rise.
  - The home page is becoming a scroll story told in chapters (GSAP ScrollTrigger: pinned, scrubbed scenes; server HTML is the final state; reduced motion gets the static layout). Build one chapter at a time and check it with the user.

## Conventions

- Use `components/ui/button-link.tsx` for every CTA. It handles external links and the "(opens in a new tab)" text for screen readers.
- Inner pages start with `components/ui/page-hero.tsx`, and sections use `Section`/`SectionHeader`.
- Every page has exactly one `h1`, and every section is labelled with `aria-labelledby`. When a heading uses `<br />`, put `{" "}` before it so screen readers keep the space. See `ACCESSIBILITY.md` for the WCAG checklist the site is held to.
- `next.config.ts` sets a strict CSP (`connect-src 'self' blob:`, no third-party scripts or images). Adding external embeds requires updating it.
- Don't publish sponsor dollar amounts. `content/sponsors.ts` stores tiers only.
- `TODO(<role>)` comments in `content/` mark facts a lead must confirm each season.
- The previous site is preserved on the local branch `archive/legacy-v1`. Use it as a reference, not a base.

## Deployment

Set `NEXT_PUBLIC_SITE_URL` in every deployed environment (used for metadata, robots, sitemap; indexing is off without it). `GET /api/health` is the uptime check. Rollback is code-only (no database). See README for the launch checklist.
