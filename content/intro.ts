// ─────────────────────────────────────────────────────────────
// HOME PAGE INTRO — "Loading Icarus"
//
// The intro plays once per browser session on the home page. It skips
// itself for reduced-motion users, when WebGL is unavailable, or when
// `model` is null.
//
// To turn it on, export the car's CAD as .glb (see public/models/CLAUDE.md),
// put it in /public/models/, and set `model` to its path.
// Never use a generated or placeholder model. It must be real team CAD.
// ─────────────────────────────────────────────────────────────

export type ForwardAxis = "+x" | "-x" | "+z" | "-z";

export const intro = {
  /** Name shown as "Loading <carName>". */
  carName: "Icarus",
  /** e.g. "/models/aerobody-2020.glb". null switches the intro off. */
  model: null as string | null,
  /** Which local axis the car's nose points along in the export. Flip this if the car drives backwards. */
  forward: "+z" as ForwardAxis,
  /** "clay" renders every part in one neutral finish. "original" keeps the CAD colours. */
  material: "clay" as "clay" | "original",
  /** sessionStorage key that marks the intro as seen. */
  storageKey: "sunstang-intro-seen",
};
