"use client";

import { animate, useReducedMotion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

// ─────────────────────────────────────────────────────────────
// "Headlight sweep" page transition.
//
// Clicking a link to another page sends a dark panel with a hard gold
// leading edge across the screen, like headlights cutting the dark.
// Once it covers the page the route changes underneath, then the panel
// carries on off the right edge and reveals the new page.
//
// Left alone (a plain cut): reduced motion, back/forward, links that open
// a new tab or download, modified clicks, other sites, links within the
// same page, and while the home intro is playing.
// ─────────────────────────────────────────────────────────────

/** Seconds to cover the page, and to uncover the new one. */
const COVER = 0.42;
const REVEAL = 0.5;
const EASE = [0.65, 0, 0.35, 1] as const;
/** If the new page takes longer than this (ms) to arrive, uncover anyway. */
const GIVE_UP = 4000;

export default function PageTransition() {
  const reduce = useReducedMotion();
  const router = useRouter();
  const pathname = usePathname();
  const sweep = useRef<HTMLDivElement>(null);
  const covered = useRef(false);
  const busy = useRef(false);
  // The #anchor of the page being swept to, if any.
  const hash = useRef("");

  const reveal = () => {
    const el = sweep.current;
    if (!el || !covered.current) return;
    covered.current = false;
    // Let the new page paint under the panel first. If it was a link to an #anchor, tell the
    // page (the sponsor carousel folds its tiers on this) and scroll there while still covered.
    requestAnimationFrame(() => {
      if (hash.current) {
        window.dispatchEvent(new CustomEvent("sunstang:jump", { detail: hash.current }));
        document.getElementById(hash.current)?.scrollIntoView({ behavior: "instant" });
        hash.current = "";
      }
      animate(el, { x: ["0vw", "200vw"] }, { duration: REVEAL, ease: EASE }).then(() => {
        el.style.visibility = "hidden";
        document.documentElement.style.scrollBehavior = "";
        busy.current = false;
      });
    });
  };

  useEffect(() => {
    if (reduce) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (document.documentElement.dataset.intro === "play" || busy.current) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || !/^https?:$/.test(url.protocol)) return;
      if (url.pathname === window.location.pathname) return; // same page (anchors, search): no sweep

      e.preventDefault();
      const el = sweep.current;
      if (!el) return router.push(url.pathname + url.search + url.hash);
      busy.current = true;
      // The site scrolls smoothly; under the cover the jump to the new page (or its #anchor) must be instant.
      document.documentElement.style.scrollBehavior = "auto";
      hash.current = decodeURIComponent(url.hash.slice(1));
      el.style.visibility = "visible";
      animate(el, { x: ["-200vw", "0vw"] }, { duration: COVER, ease: EASE }).then(() => {
        covered.current = true;
        router.push(url.pathname + url.search + url.hash);
        setTimeout(reveal, GIVE_UP);
      });
    };
    // Capture, so this runs before next/link's own click handler and can hold the navigation.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [reduce, router]);

  // The new route has rendered: sweep off and reveal it.
  useEffect(() => {
    reveal();
  }, [pathname]);

  if (reduce) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
      {/* Wider than the screen so the slanted edges never leave a corner uncovered */}
      <div ref={sweep} className="invisible absolute inset-y-0 -left-[30vw] w-[170vw]" style={{ transform: "translateX(-200vw)" }}>
        <div className="flex h-full -skew-x-12">
          <div className="flex-1 bg-ink" />
          {/* the headlight: a hard gold band on the leading edge */}
          <div className="w-[9vw] min-w-12 bg-sun" />
        </div>
      </div>
    </div>
  );
}
