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

/**
 * Pinned scroll that does nothing, as shares of the viewport height. LEAD: after a tier pins,
 * before its logos start to slide. DWELL: after the last logo is in, before the tier folds.
 * TAIL: spare pinned room past the fold point, so a fast scroll that overshoots it never
 * unpins the frame (which used to make it jerk). The pauses are scroll room, not timers:
 * the page always answers the reader's scrolling and never moves back.
 */
const LEAD = 0.3;
const DWELL = 0.35;
const TAIL = 0.5;

/**
 * When a tier is done it collapses: every logo shrinks from its big tile and glides into its
 * spot in the strip (FLY s, slightly staggered), the tier name shrinks into the strip's corner,
 * the empty frame fades (FRAME_FADE s), then the space folds up (COLLAPSE s, after COLLAPSE_AT s).
 */
const FLY = 0.75;
const FRAME_FADE = 0.3;
const COLLAPSE = 0.5;
const COLLAPSE_AT = 0.5;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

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

  if (reduce) return <>{fallback}</>;
  return (
    <div ref={first}>
      {tiers.map((t) => (
        <TierCarousel key={t.tier} tier={t} nav={nav} scrollY={scrollY} foldAll={foldAll} />
      ))}
    </div>
  );
}

type Fold = null | { near: boolean; fullH: number; start: number; pinEnd: number };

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
  const overlay = useRef<HTMLDivElement>(null);
  const [m, setM] = useState({ start: 0, distance: 0, lead: 160, dwell: 240, tail: 300, col: 240 });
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
      const natural = Math.min(window.innerWidth * 0.85, (area.current.clientHeight / s.rows) * s.ratio);
      // A tier that fits on screen without sliding stretches to the page margins, like the others.
      const cs = getComputedStyle(track.current);
      const avail = window.innerWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const cols = Math.ceil(count / s.rows);
      const col = cols * natural <= avail ? avail / cols : natural;
      const start = outer.current.getBoundingClientRect().top + window.scrollY - nav;
      const over = track.current.scrollWidth - window.innerWidth;
      const distance = over > 2 ? over : 0; // ignore hairline borders
      const vh = window.innerHeight;
      const dwell = Math.round(vh * DWELL);
      const lead = distance > 0 ? Math.round(vh * LEAD) : 0;
      const tail = Math.round((vh - nav) * TAIL);
      const prev = live.current;
      if (
        Math.abs(col - prev.col) > 0.5 ||
        Math.abs(start - prev.start) > 0.5 ||
        Math.abs(distance - prev.distance) > 0.5 ||
        dwell !== prev.dwell ||
        lead !== prev.lead ||
        tail !== prev.tail
      ) {
        live.current = { start, distance, lead, dwell, tail, col };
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
  useMotionValueEvent(scrollY, "change", (y) => {
    if (folded || !outer.current) return;
    const { start, distance, lead, dwell, tail } = live.current;
    const end = start + lead + distance + dwell;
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
    const stripH = strip.current.offsetHeight;
    if (!fold.near) {
      el.style.height = "auto";
      shiftScroll(-(fold.fullH - el.offsetHeight));
      return;
    }
    const frameH = window.innerHeight - nav;
    el.style.height = `${frameH}px`;
    // Puts the frame exactly where it already is on screen, so the swap can't be seen.
    // Measured now, not when the fold was decided, since the reader may have kept scrolling.
    const over = Math.min(frameH, Math.max(0, window.scrollY - fold.pinEnd));
    shiftScroll(fold.start + over - window.scrollY);
    const flights = overlay.current ? collapseInto(overlay.current, strip.current) : [];
    const a = animate(el, { height: [frameH, stripH] }, { duration: COLLAPSE, delay: COLLAPSE_AT, ease: EASE_OUT });
    a.then(() => {
      el.style.height = "auto";
      setLeaving(false);
    });
    return () => {
      a.stop();
      flights.forEach((f) => f.stop());
    };
    // Runs once, when the tier folds.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [folded]);

  const rawX = useTransform(scrollY, (y) =>
    frozen.current
      ? -live.current.distance
      : -Math.min(live.current.distance, Math.max(0, y - live.current.start - live.current.lead)),
  );
  const x = useSpring(rawX, SLIDE);
  const rawProgress = useTransform(scrollY, (y) => {
    const { start, lead, distance } = live.current;
    if (frozen.current) return 1;
    return distance ? Math.min(1, Math.max(0, (y - start - lead) / distance)) : 1;
  });
  const progress = useSpring(rawProgress, SLIDE);

  // Tabbing to an off-screen tile scrolls the page to it, so focus never hides behind the pin.
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    if (!track.current || !area.current) return;
    area.current.scrollLeft = 0;
    const left = e.target.getBoundingClientRect().left - track.current.getBoundingClientRect().left;
    const target = Math.min(m.distance, Math.max(0, left - window.innerWidth * 0.3));
    window.scrollTo({ top: m.start + m.lead + target, behavior: "instant" });
  };

  const frame = (overlay: boolean) => (
    <div
      className={`flex flex-col overflow-hidden ${overlay ? "absolute inset-x-0 top-0 bg-paper" : "sticky"}`}
      style={{ top: overlay ? 0 : nav, height: `calc(100svh - ${nav}px)` }}
    >
      {/* The tier stays in the top-left corner for as long as its partners are sliding past */}
      <div className={`flex shrink-0 items-baseline gap-x-5 pt-6 pb-5 ${gutter}`}>
        <h3 id={overlay ? undefined : `tier-${t.tier}`} className="display text-5xl md:text-7xl">{t.label}</h3>
        {t.amount && <p className="display text-2xl text-muted md:text-3xl">{t.amount}</p>}
      </div>

      <div ref={overlay ? undefined : area} className="relative min-h-0 flex-1 overflow-hidden pb-8">
        <motion.div ref={overlay ? undefined : track} style={{ x }} onFocus={onFocus} className={`h-full w-max ${gutter}`}>
          <ul
            aria-label={overlay ? undefined : `${t.label} sponsors`}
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
  );

  if (folded) {
    return (
      <section
        ref={outer}
        aria-labelledby={`tier-${t.tier}`}
        className={`relative border-t border-line ${leaving ? "" : "overflow-hidden"}`}
      >
        {/* Above the fading frame, so its logos can be seen flying in */}
        <div ref={strip} className={`relative z-10 flex items-start gap-6 py-5 md:gap-10 ${gutter}`}>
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
        </div>

        {/* The finished carousel's empty frame fades while its logos fly into the strip */}
        {leaving && (
          <motion.div
            ref={overlay}
            aria-hidden="true"
            inert
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: FRAME_FADE, ease: "easeOut" }}
            className="absolute inset-x-0 top-0"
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
      style={{ height: `calc(100svh - ${nav}px + ${m.lead + m.distance + m.dwell + m.tail}px)` }}
    >
      {frame(false)}
    </section>
  );
}

/**
 * FLIP each strip logo from where its tile shows it in the fading frame to its own spot, and
 * the strip's tier name from the big one. Tiles already slid off screen fade in instead.
 */
function collapseInto(frame: HTMLElement, strip: HTMLElement) {
  const flights: { stop: () => void }[] = [];
  const tiles = frame.querySelectorAll<HTMLElement>("ul > li");
  const items = strip.querySelectorAll<HTMLElement>("ul > li");

  items.forEach((li, i) => {
    const target = li.firstElementChild?.firstElementChild as HTMLElement | null;
    const area = tiles[i]?.querySelector<HTMLElement>(":scope > * > span");
    if (!target || !area) return;
    const a = area.getBoundingClientRect();
    // The logo's box inside the tile (the tile pads it by 14% of its width); or the name itself.
    const name = area.querySelector<HTMLElement>(".display");
    const f = name
      ? name.getBoundingClientRect()
      : new DOMRect(a.left + a.width * 0.14, a.top + a.width * 0.14, a.width * 0.72, a.height - a.width * 0.28);
    const l = target.getBoundingClientRect();
    target.style.transformOrigin = "50% 50%";
    if (f.right <= 0 || f.left >= window.innerWidth || !l.width || !l.height) {
      Object.assign(target.style, { opacity: "0", transform: "scale(0.6)" });
      flights.push(animate(target, { opacity: [0, 1], scale: [0.6, 1] }, { duration: 0.4, delay: FLY * 0.5, ease: EASE_OUT }));
      return;
    }
    const scale = Math.min(f.width / l.width, f.height / l.height);
    const dx = f.left + f.width / 2 - (l.left + l.width / 2);
    const dy = f.top + f.height / 2 - (l.top + l.height / 2);
    // Start pose applied now, so the strip never shows its final layout for a frame first.
    target.style.transform = `translateX(${dx}px) translateY(${dy}px) scale(${scale})`;
    flights.push(
      animate(target, { x: [dx, 0], y: [dy, 0], scale: [scale, 1] }, { duration: FLY, delay: Math.min(i, 12) * 0.025, ease: EASE_OUT }),
    );
  });

  // The tier name shrinks from the big heading into the strip's corner.
  const big = frame.querySelector<HTMLElement>("h3");
  const label = strip.firstElementChild as HTMLElement | null;
  const small = label?.querySelector<HTMLElement>("h3");
  if (big && label && small) {
    const b = big.getBoundingClientRect();
    const sm = small.getBoundingClientRect();
    label.style.transformOrigin = "0 0";
    label.style.transform = `translateX(${b.left - sm.left}px) translateY(${b.top - sm.top}px) scale(${b.height / sm.height})`;
    flights.push(
      animate(
        label,
        { x: [b.left - sm.left, 0], y: [b.top - sm.top, 0], scale: [b.height / sm.height, 1] },
        { duration: FLY, ease: EASE_OUT },
      ),
    );
  }
  return flights;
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
