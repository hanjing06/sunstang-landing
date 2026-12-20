import type { CSSProperties } from "react";

// The team's own CAD line drawing (public/brand/car/*.webp: white ink, alpha = line), used as a
// CSS mask so it takes a brand colour. Decorative only, and static.
//
//   side  — the side elevation, oversized and bleeding off the band. For dark bands (gold ink).
//   plan  — the top-down chassis plan, faint, fitted whole inside a heading's box. For light bands
//           (espresso ink); `SectionHeader sketch` places it.
//
// The parent must be `relative` (and `overflow-hidden` for side), with its content in a `relative` wrapper above.

export type Sketch = "side" | "plan";
/** Which edge the drawing bleeds off, so neighbouring bands don't repeat the same composition. */
export type SketchAt = "start" | "end";

const ratio: Record<Sketch, number> = { side: 1238 / 306, plan: 1236 / 463 };

// Placement per view and edge. Side sits low and huge, like the car pulling in; plan floats high.
const place: Record<Sketch, Record<SketchAt, string>> = {
  side: {
    start: "-left-[30%] bottom-[2%] w-[120%]",
    end: "-right-[30%] bottom-[2%] w-[120%] -scale-x-100",
  },
  // Fills its box (see SectionHeader); the drawing is fitted inside it, against one edge.
  plan: { start: "inset-0", end: "inset-0" },
};

export default function CarSketch({
  view,
  at = "start",
  tone = view === "side" ? "dark" : "light",
}: {
  view: Sketch;
  at?: SketchAt;
  tone?: "dark" | "light";
}) {
  const mask = `url(/brand/car/${view}.webp)`;
  const style: CSSProperties = {
    ...(view === "side" ? { aspectRatio: ratio[view] } : {}),
    maskImage: mask,
    WebkitMaskImage: mask,
    maskSize: "contain",
    WebkitMaskSize: "contain",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: at === "end" ? "right center" : "left center",
    WebkitMaskPosition: at === "end" ? "right center" : "left center",
  };
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${place[view][at]} ${tone === "dark" ? "bg-sun/20" : "bg-ink/[0.07]"}`}
      style={style}
    />
  );
}
