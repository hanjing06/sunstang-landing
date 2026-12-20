"use client";

import Image from "next/image";
import {
  animate,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState, type FocusEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Tile } from "@/components/sponsors/logo-board";
import type { Sponsor, SponsorTier } from "@/content/types";

export type CarouselTier = {
  tier: SponsorTier;
  label: string;
  amount?: string;
  sponsors: Sponsor[];
};

/** Rows grow as tiers go down (platinum is one huge row); `ratio` is tile width ÷ tile height. */
const shape: Record<SponsorTier, { rows: number; ratio: number }> = {
  platinum: { rows: 1, ratio: 1.3 },
  gold: { rows: 2, ratio: 1.5 },
  silver: { rows: 3, ratio: 1.6 },
  bronze: { rows: 4, ratio: 1.7 },
  supporter: { rows: 5, ratio: 1.8 },
};

/** Extra scroll (share of the viewport) a finished tier stays pinned before it folds into a strip. */
const DWELL = 0.35;

/** How long (ms) the page holds still when a tier pins and when its last partner has slid in. */
const HOLD_START = 450;
const HOLD_END = 650;

/** Springs the sideways slide so a fast scroll glides instead of snapping. */
const SLIDE = { stiffness: 110, damping: 26, mass: 0.6 };

// One shared hold for all tiers: while it lasts, wheel and touch scrolling are swallowed.
let holdUntil = 0;
const holding = () => performance.now() < holdUntil;

/**
 * Stops a downward scroll that just crossed `stop` right on it and holds it there briefly.
 * Big jumps (End key, jump links, scrollbar drags) pass straight through.
 */
function brake(prev: number, y: number, stop: number, ms: number) {
  if (!(prev < stop && y >= stop) || y - prev > window.innerHeight * 1.5) return;
  if (y > stop) window.scrollTo({ top: stop, behavior: "instant" });
  holdUntil = performance.now() + ms;
  // Tells the scroll damper to drop any glide it still has in flight.
  window.dispatchEvent(new Event("scrollhold"));
}

/** Lines the first tile and the tier name up with the page's 90rem container. */
const gutter = "ps-[max(1rem,calc((100vw-90rem)/2+1.5rem))] pe-[max(1rem,calc((100vw-90rem)/2+1.5rem))]";

/**
 * One pinned, scroll-driven carousel per tier. As a tier reaches the top, its
 * frame sticks under the navbar with the tier name in the top-left corner,
 * and scrolling down slides that tier's partners past sideways. Once they have
 * all gone by, the frame folds into a compact strip of the same logos, so the
 * finished tiers stack up as strips and scrolling back up is short. The long
 * carousel plays once per visit. Reduced motion gets `fallback` (the plain
 * vertical board) instead.
 */
export default function SponsorCarousel({ tiers, fallback }: { tiers: CarouselTier[]; fallback: ReactNode }) {
  const reduce = useReducedMotion();
  const [nav, setNav] = useState(73);
  const { scrollY } = useScroll();
  const first = useRef<HTMLDivElement>(null);
  // Jumping to something below the board (a #partner link, or arriving with a hash)
  // folds every tier first, so the jump lands where it should and skips the long run.
  const [foldAll, setFoldAll] = useState(false);

  useEffect(() => {
    const measure = () => setNav(document.querySelector("header")?.getBoundingClientRect().height ?? 73);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Swallow wheel and touch scrolling during a hold. Capture runs before the scroll damper.
  useEffect(() => {
    if (reduce) return;
    const swallow = (e: Event) => {
      if (holding() && e.cancelable) e.preventDefault();
    };
    window.addEventListener("wheel", swallow, { capture: true, passive: false });
    window.addEventListener("touchmove", swallow, { capture: true, passive: false });
    return () => {
      window.removeEventListener("wheel", swallow, { capture: true });
      window.removeEventListener("touchmove", swallow, { capture: true });
    };
  }, [reduce]);

  useEffect(() => {
    if (reduce) return;
    const below = (hash: string) => {
      const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      return !!(target && first.current && first.current.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING);
    };
    let raf = 0;
    if (below(window.location.hash)) {
      raf = requestAnimationFrame(() => {
        flushSync(() => setFoldAll(true));
        document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView({ behavior: "instant" });
      });
    }
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname === window.location.pathname && below(url.hash)) flushSync(() => setFoldAll(true));
    };
    document.addEventListener("click", onClick, true);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick, true);
    };
  }, [reduce]);

  if (reduce) return <>{fallback}</>;
  return (
    <div ref={first}>
      {tiers.map((t) => (
        <TierCarousel key={t.tier} tier={t} nav={nav} scrollY={scrollY} foldAll={foldAll} />
      ))}
    </div>
  );
}

type Fold = null | { near: boolean; fullH: number; start: number };

function TierCarousel({
  tier: t,
  nav,
  scrollY,
  foldAll,
}: {
  tier: CarouselTier;
  nav: number;
  scrollY: MotionValue<number>;
  foldAll: boolean;
}) {
  const outer = useRef<HTMLElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [m, setM] = useState({ start: 0, distance: 0, dwell: 240, col: 240 });
  // Latest metrics for the scroll transforms, which outlive renders.
  const live = useRef(m);
  const [fold, setFold] = useState<Fold>(null);
  const folded = fold !== null || foldAll;
  const s = shape[t.tier];

  useEffect(() => {
    if (folded) return;
    const measure = () => {
      if (!outer.current || !area.current || !track.current) return;
      const col = Math.min(window.innerWidth * 0.85, (area.current.clientHeight / s.rows) * s.ratio);
      const start = outer.current.getBoundingClientRect().top + window.scrollY - nav;
      const distance = Math.max(0, track.current.scrollWidth - window.innerWidth);
      const dwell = Math.round(window.innerHeight * DWELL);
      const prev = live.current;
      if (
        Math.abs(col - prev.col) > 0.5 ||
        Math.abs(start - prev.start) > 0.5 ||
        Math.abs(distance - prev.distance) > 0.5 ||
        dwell !== prev.dwell
      ) {
        live.current = { start, distance, dwell, col };
        setM(live.current);
      }
    };
    measure();
    // Fonts, images and the tiers above this one move it after first paint.
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    if (area.current) ro.observe(area.current);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [nav, s.rows, s.ratio, folded]);

  // Pause as the tier pins and again once its last partner is in, then fold a little past that.
  const prevY = useRef(0);
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = prevY.current;
    prevY.current = y;
    if (folded || !outer.current) return;
    const { start, distance, dwell } = live.current;
    brake(prev, y, start, HOLD_START);
    if (distance > 0) brake(prev, y, start + distance, HOLD_END);
    const end = start + distance + dwell;
    if (y < end) return;
    const frameH = window.innerHeight - nav;
    // Near: the frame is still on screen, so it shrinks in place under the navbar.
    // Far (e.g. a jump link went past it): fold silently and keep the view where it is.
    setFold({ near: y < end + frameH * 0.5, fullH: outer.current.offsetHeight, start });
  });

  useLayoutEffect(() => {
    const el = outer.current;
    if (!fold || !el || !strip.current) return;
    const stripH = strip.current.offsetHeight;
    if (!fold.near) {
      el.style.height = "auto";
      window.scrollBy({ top: -(fold.fullH - el.offsetHeight), behavior: "instant" });
      return;
    }
    const frameH = window.innerHeight - nav;
    el.style.height = `${frameH}px`;
    window.scrollTo({ top: fold.start, behavior: "instant" });
    const a = animate(el, { height: [frameH, stripH] }, { duration: 0.7, ease: [0.22, 1, 0.36, 1] });
    a.then(() => {
      el.style.height = "auto";
    });
    return () => a.stop();
    // Runs once, when the tier folds.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [folded]);

  const rawX = useTransform(scrollY, (y) => -Math.min(live.current.distance, Math.max(0, y - live.current.start)));
  const x = useSpring(rawX, SLIDE);
  const rawProgress = useTransform(scrollY, (y) => {
    const { start, distance } = live.current;
    return distance ? Math.min(1, Math.max(0, (y - start) / distance)) : 1;
  });
  const progress = useSpring(rawProgress, SLIDE);

  // Tabbing to an off-screen tile scrolls the page to it, so focus never hides behind the pin.
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    if (!track.current || !area.current) return;
    area.current.scrollLeft = 0;
    const left = e.target.getBoundingClientRect().left - track.current.getBoundingClientRect().left;
    const target = Math.min(m.distance, Math.max(0, left - window.innerWidth * 0.3));
    window.scrollTo({ top: m.start + target, behavior: "instant" });
  };

  if (folded) {
    return (
      <section ref={outer} aria-labelledby={`tier-${t.tier}`} className="overflow-hidden border-t border-line">
        <motion.div
          ref={strip}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: fold?.near ? 0.3 : 0 }}
          className={`flex items-start gap-6 py-5 md:gap-10 ${gutter}`}
        >
          <div className="w-28 shrink-0 md:w-44">
            <h3 id={`tier-${t.tier}`} className="display text-2xl md:text-4xl">{t.label}</h3>
            {t.amount && <p className="display mt-1 text-lg text-muted">{t.amount}</p>}
          </div>
          <ul aria-label={`${t.label} sponsors`} className="flex flex-1 flex-wrap items-center gap-x-8 gap-y-4">
            {t.sponsors.map((sp) => (
              <li key={sp.name}>
                <StripItem sponsor={sp} />
              </li>
            ))}
          </ul>
        </motion.div>
      </section>
    );
  }

  return (
    <section
      ref={outer}
      aria-labelledby={`tier-${t.tier}`}
      className="border-t border-line"
      style={{ height: `calc(100svh - ${nav}px + ${m.distance + m.dwell}px)` }}
    >
      <div className="sticky flex flex-col overflow-hidden" style={{ top: nav, height: `calc(100svh - ${nav}px)` }}>
        {/* The tier stays in the top-left corner for as long as its partners are sliding past */}
        <div className={`flex shrink-0 items-baseline gap-x-5 pt-6 pb-5 ${gutter}`}>
          <h3 id={`tier-${t.tier}`} className="display text-5xl md:text-7xl">{t.label}</h3>
          {t.amount && <p className="display text-2xl text-muted md:text-3xl">{t.amount}</p>}
        </div>

        <div ref={area} className="relative min-h-0 flex-1 overflow-hidden pb-8">
          <motion.div ref={track} style={{ x }} onFocus={onFocus} className={`h-full w-max ${gutter}`}>
            <ul
              aria-label={`${t.label} sponsors`}
              className="grid h-full grid-flow-col border-s border-t border-line"
              style={{ gridTemplateRows: `repeat(${s.rows}, minmax(0, 1fr))`, gridAutoColumns: `${m.col}px` }}
            >
              {t.sponsors.map((sp) => (
                <Tile key={sp.name} sponsor={sp} tier={t.tier} fill />
              ))}
            </ul>
          </motion.div>
        </div>

        {/* How far through this tier you are */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-line">
          <motion.div className="h-full origin-left bg-ink" style={{ scaleX: progress }} />
        </div>
      </div>
    </section>
  );
}

/** A small logo (or the name) for a folded tier's strip. Links out in a new tab when the sponsor has a `url`. */
function StripItem({ sponsor }: { sponsor: Sponsor }) {
  const body = sponsor.logo ? (
    <span className="relative block h-9 w-24 md:h-10 md:w-28">
      <Image
        src={sponsor.logo}
        alt={sponsor.name}
        fill
        sizes="112px"
        unoptimized={sponsor.logo.endsWith(".svg")}
        className="object-contain mix-blend-multiply grayscale transition-[filter] duration-150 group-hover:grayscale-0"
      />
    </span>
  ) : (
    <span className="condensed text-sm font-bold uppercase tracking-[0.04em] transition-colors duration-150 group-hover:text-bark">
      {sponsor.name}
    </span>
  );

  if (!sponsor.url) return <span className="group inline-flex min-h-11 items-center">{body}</span>;
  return (
    <a href={sponsor.url} target="_blank" rel="noreferrer" className="group inline-flex min-h-11 items-center">
      {body}
      <span className="sr-only"> website (opens in a new tab)</span>
    </a>
  );
}
