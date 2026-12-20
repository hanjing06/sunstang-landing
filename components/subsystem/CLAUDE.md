# components/subsystem/

Building blocks for subsystem content. No cards: everything is rules and rows.

- `subsystem-row.tsx`: an editorial index row (number, name, tagline, photo). Render it inside an `<ol>`.
- `design-feature.tsx`: a photo-and-specs spread for a `Design`, used in dark bands. Pass `flip` to alternate sides.
- `timeline.tsx`: ruled milestone rows. Status (`done`, `in-progress`, `planned`) is written out, never shown by colour alone.
