# Sunstang palette — brown + yellow (OKLCH)

The single source of colour truth for the site. Tokens live in `app/globals.css`;
this file explains them. Built with the OKLCH method: constant hue per family,
chroma as a % of each lightness level's sRGB maximum, contrast fixed by changing
L only.

## Tokens

| Token | OKLCH | ≈ Hex | Role |
|---|---|---|---|
| `espresso` | `oklch(0.245 0.038 55)` | `#2e1b0e` | Dark surfaces (nav, footer, dark bands). Never use pure black. |
| `cocoa` | `oklch(0.321 0.049 55)` | `#462c1a` | Raised dark surface, hover on espresso |
| `bark` | `oklch(0.396 0.061 55)` | `#603d25` | Secondary text on paper |
| `latte` | `oklch(0.8 0.03 65)` | `#ccbaaa` | Secondary text on espresso and cocoa |
| `oat` | `oklch(0.88 0.02 70)` | `#e0d6ca` | Hairlines on paper |
| `paper` | `oklch(0.985 0.004 85)` | `#fbfaf7` | Light surface. Near-white, not cream. |
| `gold` | `oklch(0.824 0.148 92)` | `#e8c23f` | The accent: fills, active states, text on dark |
| `butter` | `oklch(0.899 0.123 92)` | `#fbdb79` | Hover and pressed state of gold |
| `line-dark` | `oklch(1 0 0 / 0.14)` | — | Hairlines on espresso |

Families: browns use hue 55 (62% of max chroma), yellows use hue 92 (88% of max
chroma). `latte` and `oat` are low-chroma neutrals; they stop the browns from
reading peach or orange.

## Contrast (WCAG 2)

| Foreground on background | Ratio | Use |
|---|---|---|
| paper on espresso | 15.7 | body text on dark |
| espresso on paper | 15.7 | body text on light |
| gold on espresso | 9.5 | accent text and active nav on dark |
| espresso on gold | 9.5 | text on gold buttons |
| espresso on butter | 12.1 | text on hovered gold buttons |
| latte on espresso | 8.7 | secondary text on dark |
| latte on cocoa | 6.8 | secondary text on raised dark |
| bark on paper | 9.2 | secondary text on light |
| gold on paper | **1.65** | **never** as text, icons or focus rings on light |

## Non-CSS consumers

Three.js can't parse OKLCH. The intro (`components/intro/intro.tsx`, `SCENE_COLORS`) uses these hex equivalents: espresso `#2e1b0e`, oat `#e0d6ca` and gold `#e8c23f`. Update them if those tokens change.

## Rules

- Use gold sparingly: one accent per view (active state, primary CTA, a key word).
- Don't use orange-and-black. Dark means espresso, not black. The logo's own
  orange gradient is the only orange on the page.
- No gradients and no glows.
- Focus rings are espresso on light surfaces and gold on dark ones (handled in
  `globals.css`).
- To add a shade: generate it in the same hue family with the same chroma %,
  then check contrast. If it fails, change L only.
