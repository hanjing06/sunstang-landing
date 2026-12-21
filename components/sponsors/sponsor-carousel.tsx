"use client";

import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FocusEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Tile } from "@/components/sponsors/logo-board";
import type { Sponsor, SponsorTier } from "@/content/types";

export type CarouselTier = {
  tier: SponsorTier;
  label: string;
  amount?: string;
  sponsors: Sponsor[];
};

/**
 * Rows grow as tiers go down (platinum is one huge row); `ratio` is tile width ÷ tile height.
 * `rows` is the most a tier uses: the finished tiers' strips stack above the later ones and
 * leave them less height, so a tier drops rows rather than let a tile get shorter than MIN_TILE.
 */
const shape: Record<SponsorTier, { rows: number; ratio: number }> = {
  platinum: { rows: 1, ratio: 1.3 },
  gold: { rows: 2, ratio: 1.5 },
  silver: { rows: 3, ratio: 1.6 },
  bronze: { rows: 4, ratio: 1.7 },
  supporter: { rows: 5, ratio: 1.8 },
};

/**
 * Every tier takes the same scroll from pin to fold, so the board keeps an even rhythm: RUN is
 * the slide itself, as a share of the viewport height, and a tier with fewer logos to move
 * slides them more slowly over that same distance (a tier that fits on screen holds still).
 */
const RUN = 1.4;

/**
 * Pinned scroll that does nothing, as shares of the viewport height. LEAD: after a tier pins,
 * before its logos start to slide. DWELL: after the last logo is in, before the tier folds.
 * TAIL: spare pinned room past the fold point, so a fast scroll that overshoots it never
 * unpins the frame (which used to make it jerk). The pauses are scroll room, not timers:
 * the page always answers the reader's scrolling and never moves back.
 */
const MIN_TILE = 140;

const LEAD = 0.3;
const DWELL = 0.35;
const TAIL = 0.5;

/**
 * When a tier is done it folds into a one-line strip that stays pinned under the navbar, on top
 * of the strips before it, and the next tier pins right below the stack: the board stays locked
 * from the first tier to the last, and at the end every tier sits stacked as a strip. The
 * finished frame crossfades into its strip and the next tier (FRAME_FADE s).
 */
const FRAME_FADE = 0.45;

/** Springs the sideways slide so a fast scroll glides instead of snapping. */
const SLIDE = { stiffness: 110, damping: 26, mass: 0.6 };

/**
 * Moves the page by `delta` without the reader seeing it (the content on screen is in the
 * same place before and after), and tells the scroll damper so any glide in flight carries on.
 */
function shiftScroll(delta: number) {
  if (!delta) return;
  window.scrollBy({ top: delta, behavior: "instant" });
  window.dispatchEvent(new CustomEvent("scrollshift", { detail: delta }));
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

  // The browser's scroll anchoring would nudge the page as tiers change height; this
  // component already keeps the view steady itself, so turn it off while it is mounted.
  useEffect(() => {
    if (reduce) return;
    const html = document.documentElement;
    const before = html.style.overflowAnchor;
    html.style.overflowAnchor = "none";
    return () => {
      html.style.overflowAnchor = before;
    };
  }, [reduce]);

  useEffect(() => {
    const measure = () => setNav(document.querySelector("header")?.getBoundingClientRect().height ?? 73);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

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
    // The page transition announces an #anchor it is about to scroll to on arrival.
    const onJump = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (id && below(`#${id}`)) flushSync(() => setFoldAll(true));
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("sunstang:jump", onJump);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("sunstang:jump", onJump);
    };
  }, [reduce]);

  // Height of each tier's strip once it has folded (0 until then); the strips stack under the navbar.
  const [strips, setStrips] = useState<number[]>(() => tiers.map(() => 0));
  const onStrip = useCallback((i: number, h: number) => {
    setStrips((prev) => (Math.abs(prev[i] - h) < 0.5 ? prev : prev.map((v, j) => (j === i ? h : v))));
  }, []);

  if (reduce) return <>{fallback}</>;
  return (
    <div ref={first}>
      {tiers.map((t, i) => (
        <TierCarousel
          key={t.tier}
          index={i}
          tier={t}
          nav={nav}
          stack={strips.slice(0, i).reduce((a, b) => a + b, 0)}
          // Once every tier has folded the strips stop pinning and leave together, as one block.
          stuck={strips.some((h) => h === 0)}
          onStrip={onStrip}
          scrollY={scrollY}
          foldAll={foldAll}
        />
      ))}
    </div>
  );
}

type Fold = null | { near: boolean; fullH: number; start: number; pinEnd: number };

function TierCarousel({
  index,
  tier: t,
  nav: navbar,
  stack,
  stuck,
  onStrip,
  scrollY,
  foldAll,
}: {
  index: number;
  tier: CarouselTier;
  nav: number;
  /** Height of the finished tiers' strips pinned above this one. */
  stack: number;
  /** Whether this tier's strip pins on the stack once folded (false once every tier is done). */
  stuck: boolean;
  onStrip: (index: number, height: number) => void;
  scrollY: MotionValue<number>;
  foldAll: boolean;
}) {
  // This tier pins just below the navbar and the strips stacked above it.
  const nav = navbar + stack;
  const outer = useRef<HTMLElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const s0 = shape[t.tier];
  const [m, setM] = useState({ start: 0, distance: 0, lead: 160, run: 900, dwell: 240, tail: 300, col: 240, rows: s0.rows });
  // Latest metrics for the scroll transforms, which outlive renders.
  const live = useRef(m);
  const [fold, setFold] = useState<Fold>(null);
  const folded = fold !== null || foldAll;
  // True while a finished tier fades out and folds; the big frame stays on top until then.
  const [leaving, setLeaving] = useState(false);
  // Once a tier is done its logos stay where they ended, even as the page resets under them.
  const frozen = useRef(false);
  const s = shape[t.tier];
  const count = t.sponsors.length;

  useEffect(() => {
    if (folded) return;
    const measure = () => {
      if (!outer.current || !area.current || !track.current) return;
      const gridH = area.current.clientHeight - parseFloat(getComputedStyle(area.current).paddingBottom);
      const rows = Math.max(1, Math.min(s.rows, Math.floor(gridH / MIN_TILE)));
      const natural = Math.min(window.innerWidth * 0.85, (gridH / rows) * s.ratio);
      // A tier that fits on screen without sliding stretches to the page margins, like the others.
      const cs = getComputedStyle(track.current);
      const avail = window.innerWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const cols = Math.ceil(count / rows);
      const col = cols * natural <= avail ? avail / cols : natural;
      const start = outer.current.getBoundingClientRect().top + window.scrollY - nav;
      const over = track.current.scrollWidth - window.innerWidth;
      const distance = over > 2 ? over : 0; // ignore hairline borders
      const vh = window.innerHeight;
      const dwell = Math.round(vh * DWELL);
      const lead = Math.round(vh * LEAD);
      const run = Math.round(vh * RUN);
      const tail = Math.round((vh - nav) * TAIL);
      const prev = live.current;
      if (
        Math.abs(col - prev.col) > 0.5 ||
        rows !== prev.rows ||
        Math.abs(start - prev.start) > 0.5 ||
        Math.abs(distance - prev.distance) > 0.5 ||
        dwell !== prev.dwell ||
        lead !== prev.lead ||
        run !== prev.run ||
        tail !== prev.tail
      ) {
        live.current = { start, distance, lead, run, dwell, tail, col, rows };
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
  }, [nav, s.rows, s.ratio, folded, count]);

  // Fold once the last partner is in and the reader has scrolled a little past.
  useMotionValueEvent(scrollY, "change", () => {
    if (folded || !outer.current) return;
    // Read the page now, not the event's value: a tier above that just folded has already
    // moved the page (and this tier) back up in this same event.
    const y = window.scrollY;
    const { start, lead, run, dwell, tail } = live.current;
    const end = start + lead + run + dwell;
    if (y < end) return;
    // `over`: how far the frame has already scrolled up past its pinned spot (0 while pinned).
    // Near: some of the frame is still on screen, so it fades out and folds right where it is.
    // Far (e.g. a jump link went past it): fold silently and keep the view where it is.
    const frameH = window.innerHeight - nav;
    const over = Math.max(0, y - (end + tail));
    const near = over < frameH;
    frozen.current = true;
    const fullH = outer.current.offsetHeight;
    // Apply it in this very frame: a render a few frames later lets the frame drift first.
    flushSync(() => {
      setLeaving(near);
      setFold({ near, fullH, start, pinEnd: end + tail });
    });
  });

  useLayoutEffect(() => {
    const el = outer.current;
    if (!fold || !el || !strip.current) return;
    if (!fold.near) {
      el.style.height = "auto";
      shiftScroll(-(fold.fullH - el.offsetHeight));
      return;
    }
    const frameH = window.innerHeight - nav;
    el.style.height = "auto";
    // Scroll back to where this tier pinned: its strip lands in its pinned spot on the stack
    // and the next tier, which starts right under the strip, is at its own pin. `over`: how far
    // this frame had already scrolled up past its pin, measured now, since the reader may have
    // kept scrolling.
    const over = Math.min(frameH, Math.max(0, window.scrollY - fold.pinEnd));
    shiftScroll(fold.start + over - window.scrollY);
    const done = window.setTimeout(() => setLeaving(false), FRAME_FADE * 1000 + 50);
    return () => window.clearTimeout(done);
    // Runs once, when the tier folds.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [folded]);

  // Tell the board how tall this tier's strip is, so the tiers below pin under it.
  useLayoutEffect(() => {
    const el = strip.current;
    const section = outer.current;
    if (!folded || !el || !section) return;
    const report = () => onStrip(index, section.offsetHeight);
    report();
    const ro = new ResizeObserver(report);
    ro.observe(el);
    return () => {
      ro.disconnect();
      onStrip(index, 0);
    };
  }, [folded, index, onStrip]);

  // How far through its slide this tier is, 0 to 1: the same scroll for every tier.
  const through = (y: number) => {
    const { start, lead, run } = live.current;
    return frozen.current ? 1 : Math.min(1, Math.max(0, (y - start - lead) / run));
  };
  const rawX = useTransform(scrollY, (y) => -live.current.distance * through(y));
  const x = useSpring(rawX, SLIDE);
  const rawProgress = useTransform(scrollY, through);
  const progress = useSpring(rawProgress, SLIDE);

  // Tabbing to an off-screen tile scrolls the page to it, so focus never hides behind the pin.
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    if (!track.current || !area.current) return;
    area.current.scrollLeft = 0;
    const left = e.target.getBoundingClientRect().left - track.current.getBoundingClientRect().left;
    const target = Math.min(m.distance, Math.max(0, left - window.innerWidth * 0.3));
    window.scrollTo({ top: m.start + m.lead + (m.distance ? (target / m.distance) * m.run : 0), behavior: "instant" });
  };

  const frame = (overlay: boolean) => (
    <div
      className={`flex flex-col overflow-hidden ${overlay ? "absolute inset-x-0 top-0 bg-paper" : "sticky"}`}
      style={{ top: overlay ? 0 : nav, height: `calc(100svh - ${nav}px)` }}
    >
      {/* The tier stays in the top-left corner for as long as its partners are sliding past */}
      <div className={`flex shrink-0 flex-wrap items-baseline gap-x-5 pt-6 pb-5 ${gutter}`}>
        <h3 id={overlay ? undefined : `tier-${t.tier}`} className="display text-5xl md:text-7xl">{t.label}</h3>
        {t.amount && <p className="display whitespace-nowrap text-2xl text-muted md:text-3xl">{t.amount}</p>}
      </div>

      <div ref={overlay ? undefined : area} className="relative min-h-0 flex-1 overflow-hidden pb-8">
        <motion.div ref={overlay ? undefined : track} style={{ x }} onFocus={onFocus} className={`h-full w-max ${gutter}`}>
          <ul
            aria-label={overlay ? undefined : `${t.label} sponsors`}
            className="grid h-full grid-flow-col border-s border-t border-line"
            style={{ gridTemplateRows: `repeat(${m.rows}, minmax(0, 1fr))`, gridAutoColumns: `${m.col}px` }}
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
  );

  if (folded) {
    return (
      <section
        ref={outer}
        aria-labelledby={`tier-${t.tier}`}
        className={`${stuck ? "sticky" : "relative"} border-t border-line bg-paper ${leaving ? "z-30" : "z-20"}`}
        style={stuck ? { top: nav } : undefined}
      >
        {/* The strip the finished tier folds into, pinned on the stack under the navbar */}
        <div ref={strip} className={`relative flex items-center gap-6 bg-paper py-3 md:gap-10 ${gutter}`}>
          {/* Wide enough for the longest name and note on one line, so every strip's logos line up */}
          <div className="w-44 shrink-0 whitespace-nowrap md:w-64">
            <h3 id={`tier-${t.tier}`} className="display text-2xl md:text-4xl">{t.label}</h3>
            {t.amount && <p className="display text-sm text-muted md:text-lg">{t.amount}</p>}
          </div>
          {/* One line, so the stack stays short; the rest scrolls sideways (focus scrolls it too).
              contain:paint keeps the hidden logos from widening the page on phones. */}
          <ul
            aria-label={`${t.label} sponsors`}
            className="flex min-w-0 flex-1 items-center gap-x-8 overflow-x-auto [contain:paint] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {t.sponsors.map((sp) => (
              <li key={sp.name} className="shrink-0">
                <StripItem sponsor={sp} />
              </li>
            ))}
          </ul>
        </div>

        {/* The finished carousel fades away over the next tier, which is already pinned beneath it */}
        {leaving && (
          <motion.div
            ref={overlay}
            aria-hidden="true"
            inert
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: FRAME_FADE, ease: "easeOut" }}
            className="absolute inset-x-0 top-0 z-10"
          >
            {frame(true)}
          </motion.div>
        )}
      </section>
    );
  }

  return (
    <section
      ref={outer}
      aria-labelledby={`tier-${t.tier}`}
      className="border-t border-line"
      style={{ height: `calc(100svh - ${nav}px + ${m.lead + m.run + m.dwell + m.tail}px)` }}
    >
      {frame(false)}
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
    <span className="text-sm font-bold uppercase tracking-[0.04em] transition-colors duration-150 group-hover:text-bark">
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
