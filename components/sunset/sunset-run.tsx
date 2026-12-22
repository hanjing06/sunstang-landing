import type { ReactNode } from "react";
import Mustang from "@/components/sunset/mustang";

/** Dashes on the ground: left edge and width (% of the screen), and drop below the horizon (px). */
const DASHES = [
  { left: 4, width: 9, top: 14 },
  { left: 21, width: 4, top: 34 },
  { left: 34, width: 14, top: 22 },
  { left: 52, width: 5, top: 48 },
  { left: 63, width: 10, top: 12 },
  { left: 78, width: 6, top: 30 },
  { left: 90, width: 7, top: 44 },
];

/**
 * The setting sun with the mustang galloping across it, on a horizon that spans the band.
 * Decorative (hidden from screen readers): give the page its own heading or status text.
 *
 * Put it on `bg-espresso`, in an `overflow-hidden` parent. `before` and `after` stand on the horizon
 * either side of the sun (the 404 page puts its 4s there).
 */
export default function SunsetRun({
  before,
  after,
  sunClassName = "w-[min(78vw,34rem)]",
}: {
  before?: ReactNode;
  after?: ReactNode;
  /** Width of the sun; everything in the scene scales from it. */
  sunClassName?: string;
}) {
  return (
    <div aria-hidden="true" className="sunset-run pointer-events-none relative">
      <div className="flex items-end justify-center">
        {before}
        {/* Sun: r=200, sunk below the horizon at y=330. The svg box ends at the horizon. */}
        <svg viewBox="0 0 400 330" className={`block shrink-0 overflow-hidden ${sunClassName}`}>
          <circle cx="200" cy="200" r="200" className="fill-gold" />
          <g className="fill-espresso">
            <rect className="sr-cloud" x="-30" y="62" width="150" height="5" />
            <rect className="sr-cloud" x="250" y="84" width="180" height="7" />
            <rect className="sr-cloud" x="-30" y="118" width="96" height="9" />
          </g>
          <g transform="translate(38 126)" className="text-espresso">
            <Mustang farClassName="text-bark" />
          </g>
        </svg>
        {after}
      </div>
      <div className="h-px bg-line-dark" />
      <div className="h-16 overflow-hidden">
        <div className="sr-ground relative h-full">
          {[0, 50].map((offset) =>
            DASHES.map((d) => (
              <span
                key={`${offset}-${d.left}`}
                className="absolute h-0.5 bg-bark"
                style={{ left: `${offset + d.left / 2}%`, width: `${d.width / 2}%`, top: d.top }}
              />
            )),
          )}
        </div>
      </div>
    </div>
  );
}
