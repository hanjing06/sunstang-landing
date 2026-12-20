"use client";

import { useEffect } from "react";

// ─────────────────────────────────────────────────────────────
// Speed-based scroll damping for mouse wheels and trackpads.
//
// Slow scrolling passes through almost untouched. The faster the wheel
// moves, the less of each step reaches the page, so a flick down the
// page still lands on the content instead of skipping past it.
//
// Left native on purpose: touch, keyboard, scrollbar drags, anchor links,
// zoom (ctrl/cmd + wheel), horizontal scroll, scrollable inner elements,
// reduced motion, and while the home intro holds the page. A "scrollshift"
// window event (sent by the sponsor carousel when it re-lays out the page
// under the reader) moves any glide in flight by the same amount.
// ─────────────────────────────────────────────────────────────

/** Wheel speed (px/ms) below which nothing is damped. */
const FREE_SPEED = 1.2;
/** How hard speed above FREE_SPEED is resisted. Higher = stronger brake. */
const RESISTANCE = 0.3;
/** Least share of a wheel step that still moves the page. */
const MIN_FACTOR = 0.3;
/** Share of the remaining distance covered per 60fps frame. */
const EASE = 0.14;
/** A pause longer than this (ms) starts a fresh gesture. */
const GESTURE_GAP = 160;

function wheelPixels(e: WheelEvent) {
  if (e.deltaMode === 1) return e.deltaY * 16;
  if (e.deltaMode === 2) return e.deltaY * window.innerHeight;
  return e.deltaY;
}

/** True if something between the target and the page can scroll in this direction itself. */
function innerScroller(target: EventTarget | null, dy: number) {
  let el = target instanceof Element ? target : null;
  while (el && el !== document.body && el !== document.documentElement) {
    const { overflowY } = getComputedStyle(el);
    if ((overflowY === "auto" || overflowY === "scroll") && el.scrollHeight > el.clientHeight) {
      const atTop = el.scrollTop <= 0;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
      if ((dy < 0 && !atTop) || (dy > 0 && !atBottom)) return true;
    }
    el = el.parentElement;
  }
  return false;
}

export default function ScrollDamper() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const html = document.documentElement;

    let target = window.scrollY;
    let lastSet = window.scrollY;
    let speed = 0;
    let lastWheel = 0;
    let frame = 0;
    let lastFrame = 0;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const tick = (now: number) => {
      // Something else moved the page (keyboard, scrollbar, anchor): hand control back.
      if (Math.abs(window.scrollY - lastSet) > 2) {
        target = window.scrollY;
        stop();
        return;
      }
      const dt = lastFrame ? Math.min(now - lastFrame, 64) : 16.7;
      lastFrame = now;
      const ease = 1 - Math.pow(1 - EASE, dt / 16.7);
      const current = window.scrollY;
      const gap = target - current;
      if (Math.abs(gap) < 0.5) {
        window.scrollTo({ top: target, behavior: "instant" });
        lastSet = window.scrollY;
        stop();
        return;
      }
      window.scrollTo({ top: current + gap * ease, behavior: "instant" });
      lastSet = window.scrollY;
      frame = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (reduce.matches || e.ctrlKey || e.metaKey || e.defaultPrevented) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (html.dataset.intro === "play" || getComputedStyle(document.body).overflowY === "hidden") return;
      const dy = wheelPixels(e);
      if (dy === 0 || innerScroller(e.target, dy)) return;

      e.preventDefault();

      const now = e.timeStamp;
      const dt = now - lastWheel;
      lastWheel = now;
      if (dt > GESTURE_GAP) speed = 0;
      const instant = Math.abs(dy) / Math.max(dt, 8);
      speed = speed * 0.7 + instant * 0.3;

      const factor = Math.max(MIN_FACTOR, 1 / (1 + RESISTANCE * Math.max(0, speed - FREE_SPEED)));

      if (!frame) {
        target = window.scrollY;
        lastSet = window.scrollY;
        lastFrame = 0;
      }
      const max = html.scrollHeight - window.innerHeight;
      target = Math.min(max, Math.max(0, target + dy * factor));
      if (!frame) frame = requestAnimationFrame(tick);
    };

    // The page was re-laid out under the reader: carry the glide in flight along with it.
    const onShift = (e: Event) => {
      const delta = (e as CustomEvent<number>).detail;
      if (!frame || typeof delta !== "number") return;
      target += delta;
      lastSet += delta;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scrollshift", onShift);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scrollshift", onShift);
      stop();
    };
  }, []);

  return null;
}
