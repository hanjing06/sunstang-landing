# public/team/

Lead portraits referenced from `content/leads.ts`. Use 3:4 portraits at about 800×1067 in `.webp`, named `<first>-<last>.webp` for new people. When a lead leaves, remove their photo along with their entry.

Frame every portrait the same way so the roster lines up:

- Upright. Phone and camera files are often stored sideways with a rotation flag, so apply it (sharp's `.rotate()`) before cropping.
- The face (brow to chin) is about 31% of the photo's width and centred left to right.
- The top of the face sits about 27% of the way down, which leaves the same headroom above every head.

The 2026–27 set was cropped this way from the full-size originals, with macOS Vision finding each face. After replacing a photo, delete `.next/cache/images` (and `.next/dev/cache/images`) or the dev server keeps showing the old one.
