# components/

Presentational components grouped by area. Server components unless they need browser APIs.

- `layout/`: navbar, footer
- `ui/`: Section, SectionHeader, PageHero, ButtonLink, Marquee, Reveal
- `subsystem/`: index row, design feature, timeline
- `people/`: lead card
- `sponsors/`: logo board and `Tile` (logo or name, links out when `url` is set), the pinned scroll-driven carousel that folds finished tiers into strips (client), and the email-app sponsor form (client)
- `intro/`: the "Loading Icarus" home intro (Three.js, client-only)

Components take typed data from `content/types.ts` as props. They never import season-specific copy directly.
