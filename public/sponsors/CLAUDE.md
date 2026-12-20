# public/sponsors/

Sponsor logos for the logo board on `/sponsors` (`components/sponsors/logo-board.tsx`).

- One file per sponsor, named by slug: `mitsuba.svg`, `gene-haas-foundation.png`.
- Prefer SVG. Otherwise a PNG at least 600px wide, transparent or white background (white melts into the page).
- Use the sponsor's official logo from their brand or press kit, or one they sent the team. Never redraw or approximate one.
- Then set `logo: "/sponsors/<file>"` and `url: "https://…"` (their official site) on the entry in `content/sponsors.ts`.
- Images must live here: the CSP blocks images from other sites.

A sponsor without `logo` shows its name in display type, so the board never has holes.
