# components/

Presentational components grouped by area. Server components unless they need browser APIs.

- `layout/`: navbar, footer
- `ui/`: Section, SectionHeader, PageHero, ButtonLink, Marquee, Reveal
- `subsystem/`: index row, design feature, timeline
- `people/`: lead card
- `sponsors/`: logo board and `Tile` (logo or name, links out when `url` is set), the pinned scroll-driven carousel that folds finished tiers into strips (client), and the email-app sponsor form (client)
- `home/`: the home hero (CSS-only kinetic type: masked line rise, gold charge on "sunlight.", subteam roll; styles under "Home hero" in globals.css), and `team-story` (client, GSAP: the pinned chapter where the team photo opens from a window between "Built by / students." to full bleed), `manifesto-film` (client, GSAP: the manifesto as a pinned, scroll-snapped title sequence; `|` in the copy splits it into full-screen cards, `*word*` marks a keyword that punches in from a zoom; cards alternate rising and sliding in (`STYLES` in the file); the last card ends with its keyword rushing the camera into the ring; only one card is ever visible; reduced motion and no-JS get the plain paragraph), and `subteam-ring` (client, GSAP + WebGL via `ring-scene.ts`: "Nine teams." enters with its letters rising and the ring swinging into place, then pins inside a ring of subteam photos that scroll turns one subteam per snapped step, seen through a focal lens that magnifies the front photo and softens the sides; clicking the front photo or the name zooms it full screen and `zoom-handoff.ts` lands it in the subteam page's photo slot via `subsystem/zoom-landing`; without JS or with reduced motion it renders the plain numbered index)
- `intro/`: the "Loading Icarus" home intro (Three.js, client-only)

Components take typed data from `content/types.ts` as props. They never import season-specific copy directly.
