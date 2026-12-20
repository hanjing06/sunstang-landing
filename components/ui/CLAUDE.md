# components/ui/

Shared primitives. Use these instead of restyling ad hoc:

- `Section` / `SectionHeader`: full-bleed bands (`tone="light" | "dark" | "sun"`) and big condensed headlines with an optional intro. No eyebrow labels.
- `PageHero`: the dark top band and `h1` for inner pages. It always carries the car sketch; `sketch="start" | "end"` picks the edge it bleeds off (alternate between neighbouring pages).
- `CarSketch`: the team's own CAD drawing (`public/brand/car/`), static, as a coloured mask. Dark bands get the oversized side view in faint gold; light bands get the top-down plan in faint espresso, fitted whole inside the heading's box (from the band's top to just above its content), never across the content. Set it with `Section sketch` on dark bands and `SectionHeader sketch` on light ones. Put it only on bands that are mostly type, never behind photos, logo grids or form fields, and vary the edge so two bands in a row don't match.
- `ButtonLink`: the only CTA style.
  - Flat fills, square corners, a trailing arrow and a 0.96 press.
  - Variants are `sun`, `ink`, `paper`, `outline` and `outline-dark`.
- `Marquee`: the sponsor ticker. It pauses on hover, and stops and wraps under reduced motion.
- `Reveal` (client): a single 400ms, 12px scroll rise, skipped under reduced motion. `as="li" | "article" | "figure"` keeps semantics. Stagger siblings with `delay={stagger(i)}` from `stagger.ts` (a plain module, so server components can call it). `SectionHeader`, `PageHero`, subsystem rows, design features, timeline rows and lead cards already reveal themselves.
