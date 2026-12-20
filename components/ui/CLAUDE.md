# components/ui/

Shared primitives. Use these instead of restyling ad hoc:

- `Section` / `SectionHeader`: full-bleed bands (`tone="light" | "dark" | "sun"`) and big condensed headlines with an optional intro. No eyebrow labels.
- `PageHero`: the dark top band and `h1` for inner pages.
- `ButtonLink`: the only CTA style.
  - Flat fills, square corners, a trailing arrow and a 0.96 press.
  - Variants are `sun`, `ink`, `paper`, `outline` and `outline-dark`.
- `Marquee`: the sponsor ticker. It pauses on hover, and stops and wraps under reduced motion.
- `Reveal` (client): a single 400ms, 12px scroll rise, skipped under reduced motion. `as="li" | "article" | "figure"` keeps semantics. Stagger siblings with `delay={stagger(i)}` from `stagger.ts` (a plain module, so server components can call it). `SectionHeader`, `PageHero`, subsystem rows, design features, timeline rows and lead cards already reveal themselves.
