# app/

Routes only (Next.js App Router). Pages read data from `@/content` and render with `@/components`; they should not contain copy that changes each season.

- `layout.tsx` loads the single font (Jost), navbar, footer and skip link.
- `globals.css` holds every OKLCH brand token, the `.display` headline style, `.photo` and the marquee animation. Change colours there only.
- `sitemap.ts` builds itself from `content/subsystems`. Add new top-level routes to its `pages` list and to `scripts/smoke.mjs`.
- Page metadata comes from `pageMetadata({ title, description, path })` in `lib/seo.ts`, which sets the canonical URL and share previews. Site-wide defaults and the schema.org JSON-LD live there too.
- New top-level page: add `app/<name>/page.tsx` with `metadata` from `pageMetadata()` and `<main id="main-content">`, start it with `<PageHero>` (which renders the one `h1`), then add it to `components/layout/navbar.tsx`.
