# components/subsystem/

Building blocks for subsystem content. No cards: everything is rules and rows.

- `subsystem-row.tsx`: an editorial index row (number, name, tagline, photo). Render it inside an `<ol>`.
- `design-feature.tsx`: a photo-and-specs spread for a `Design`, used in dark bands. Pass `flip` to alternate sides.
- `timeline.tsx`: ruled milestone rows. Status (`done`, `in-progress`, `planned`) is written out, never shown by colour alone.
- `zoom-landing.tsx` (client): drop it inside the subteam page photo slot. When the page was opened from the home ring, the full-screen photo from `components/home/zoom-handoff.ts` shrinks into the slot and is removed; otherwise it does nothing.
