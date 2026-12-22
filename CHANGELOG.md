# Changelog

## Unreleased — 2026–27 rebrand

- Editorial redesign:
  - One typeface (Archivo, condensed headlines).
  - OKLCH ink, paper, sun and purple palette.
  - Hairline rules instead of cards.
  - Sponsor marquee.
  - No eyebrows, gradients or glows.
- Moved all editable copy into typed files under `content/`.
- Added one page per subsystem (overview, goals, designs, timeline, skills, leads).
- Added the /subsystems index and /join pages, and a footer.
- Rebuilt /sponsors with partner packages and the sponsor list grouped by tier.
- Removed the generated 3D car. Only real CAD or Blender exports should be used.
- Added the "Loading Icarus" home intro: the CAD builds part by part, drives at the camera, and its headlights flood into the hero. It plays once per session, can be skipped, and is off until a `.glb` export is configured.
- Added a loading screen for slow connections, which also opens the home page once per visit (the wordmark splits open on a running mustang, then becomes the home page header) and a new 404 page (a mustang galloping past the setting sun). CSS is now inlined in the HTML so the loading screen paints first.
- The home page header is now the SUNSTANG wordmark on a light band, replacing "We race on sunlight."
- Added a CLAUDE.md to every folder; archived the old site on `archive/legacy-v1`.

## 0.1.0

- Added the Sunstang landing, team, and sponsor pages.
- Added supplied project, subsystem, team, and brand imagery.
- Added accessible responsive navigation and carousel controls.
- Added reduced-motion support, keyboard focus styles, and skip navigation.
- Added production metadata, security headers, robots, sitemap, and manifest.
- Added custom error and not-found experiences.
- Added a health-check endpoint and documented launch/rollback procedures.
