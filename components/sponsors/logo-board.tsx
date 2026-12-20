import Image from "next/image";
import type { CSSProperties } from "react";
import type { Sponsor, SponsorTier } from "@/content/types";

/**
 * Columns grow as tiers go down: platinum gets full-width rows, supporters
 * the densest grid. Fallback names scale with the tile (cqw) so long names
 * never overflow.
 */
const layout: Record<SponsorTier, { grid: string; tile: string; pad: string; name: string }> = {
  platinum: { grid: "grid-cols-1", tile: "h-44 md:h-60", pad: "px-[20%] py-12 md:px-[34%] md:py-16", name: "text-[min(7rem,10cqw)]" },
  gold: { grid: "grid-cols-1 sm:grid-cols-2", tile: "aspect-[2/1]", pad: "p-[9%]", name: "text-[min(4rem,11cqw)]" },
  silver: { grid: "grid-cols-2 md:grid-cols-3", tile: "aspect-[3/2]", pad: "p-[11%]", name: "text-[min(2.75rem,12cqw)]" },
  bronze: { grid: "grid-cols-2 sm:grid-cols-3 md:grid-cols-4", tile: "aspect-[4/3]", pad: "p-[12%]", name: "text-[min(2rem,12cqw)]" },
  supporter: { grid: "grid-cols-2 sm:grid-cols-3 md:grid-cols-5", tile: "aspect-[4/3]", pad: "p-[12%]", name: "text-[min(1.5rem,12cqw)]" },
};

/** One sponsor tile. `fill` makes it fill a fixed-size cell (the carousel) instead of sizing itself. */
export function Tile({
  sponsor,
  tier,
  fill = false,
  className = "",
  style,
}: {
  sponsor: Sponsor;
  tier: SponsorTier;
  fill?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const l = layout[tier];
  const area = fill ? "min-h-0 flex-1" : `shrink-0 ${l.tile}`;
  const pad = fill ? "p-[14%]" : l.pad;
  const body = (
    <>
      <span className={`relative flex items-center justify-center ${area}`}>
        {sponsor.logo ? (
          <Image
            src={sponsor.logo}
            alt={sponsor.name}
            fill
            sizes={tier === "platinum" ? "(max-width: 1024px) 100vw, 1200px" : "(max-width: 768px) 50vw, 33vw"}
            unoptimized={sponsor.logo.endsWith(".svg")}
            // multiply melts white logo backgrounds into the paper
            className={`object-contain ${pad} mix-blend-multiply grayscale transition-[filter] duration-150 group-hover:grayscale-0`}
          />
        ) : (
          <span className={`display break-words px-3 text-center transition-colors duration-150 group-hover:text-bark ${l.name}`}>
            {sponsor.name}
          </span>
        )}
      </span>
      <span className="mt-auto block px-4 pb-4 text-xs leading-snug text-muted">{sponsor.support}</span>
    </>
  );

  const cell = "group flex flex-1 flex-col";
  return (
    <li style={style} className={`@container flex min-w-0 flex-col border-e border-b border-line ${fill ? "min-h-0" : ""} ${className}`}>
      {sponsor.url ? (
        <a href={sponsor.url} target="_blank" rel="noreferrer" className={`${cell} transition-colors duration-150 hover:bg-oat/40`}>
          {body}
          <span className="sr-only"> website (opens in a new tab)</span>
        </a>
      ) : (
        <div className={cell}>{body}</div>
      )}
    </li>
  );
}

/** A ruled board of sponsor logos for one tier. Tiles link out when the sponsor has a `url`. */
export default function LogoBoard({ sponsors, tier, label }: { sponsors: Sponsor[]; tier: SponsorTier; label: string }) {
  return (
    <ul aria-label={label} className={`grid border-s border-t border-line ${layout[tier].grid}`}>
      {sponsors.map((s) => (
        <Tile key={s.name} sponsor={s} tier={tier} />
      ))}
    </ul>
  );
}
