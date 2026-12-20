# content/subsystems/

One file per subteam, each default-exporting a `Subsystem`. `index.ts` sets the order and generates the pages.

- **Add a subteam:** copy an existing file, change `slug` and the content, import it in `index.ts`, and add a photo at `public/subsystems/<slug>.webp`.
- **Don't rename a `slug`** once it's live. It is the URL, and leads link to it via `leads.ts`.
- **Timeline:** update each milestone's `status` as the season moves (`planned`, then `in-progress`, then `done`).
- **Divisions** are `electrical`, `mechanical` or `operations` (labels are in `index.ts`).
