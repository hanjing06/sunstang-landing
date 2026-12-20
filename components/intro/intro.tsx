"use client";

import { useEffect, useRef, useState } from "react";
import { intro } from "@/content/intro";

/*
  Home-page intro overlay. Whether it plays is decided BEFORE first paint by
  the inline script in app/layout.tsx (it sets <html data-intro="play">);
  CSS keeps this overlay hidden otherwise, so returning visitors never see a
  flash. Three.js is imported only when the intro actually plays.

  Three.js can't read OKLCH, so the scene gets hex equivalents of the palette
  tokens (docs/palette.md): espresso, oat (clay finish), gold (edge trace).
*/
const SCENE_COLORS = { background: "#2e1b0e", clay: "#e0d6ca", edge: "#e8c23f" };
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

export default function Intro() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lightRefs = useRef<(HTMLDivElement | null)[]>([]);
  const floodRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLParagraphElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const endRef = useRef<(animated: boolean) => void>(() => {});
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== "play" || !intro.model) return;
    const model = intro.model;

    let done = false;
    let stopScene = () => {};
    let leaveTimer: ReturnType<typeof setTimeout> | undefined;
    let holdTimer: ReturnType<typeof setTimeout> | undefined;

    // Keep the page underneath out of reach while the intro runs.
    const page = Array.from(document.body.children).filter(
      (el) => el !== rootRef.current && el.tagName !== "SCRIPT",
    );
    page.forEach((el) => el.setAttribute("inert", ""));
    skipRef.current?.focus();

    const release = () => {
      stopScene();
      page.forEach((el) => el.removeAttribute("inert"));
      delete html.dataset.intro;
    };

    const end = (animated: boolean) => {
      if (done) return;
      done = true;
      try {
        sessionStorage.setItem(intro.storageKey, "1");
      } catch {
        // storage blocked: the intro may replay next load, which is harmless
      }
      if (animated) {
        setLeaving(true);
        leaveTimer = setTimeout(release, 500);
      } else {
        release();
      }
    };
    endRef.current = end;

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && end(true);
    window.addEventListener("keydown", onKey);

    const probe = document.createElement("canvas");
    if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) {
      end(false);
    } else {
      import("./icarus-scene")
        .then(({ startIntroScene }) => {
          if (done || !canvasRef.current) return;
          stopScene = startIntroScene(
            canvasRef.current,
            { model, forward: intro.forward, material: intro.material, colors: SCENE_COLORS },
            {
              onProgress: (p) => {
                if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
                const pct = Math.round(p * 100);
                if (pctRef.current) pctRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
                progressRef.current?.setAttribute("aria-valuenow", String(pct));
              },
              onHeadlights: ({ points, intensity }) => {
                const reach = Math.max(window.innerWidth, window.innerHeight) * 1.8;
                points.forEach((pt, i) => {
                  const el = lightRefs.current[i];
                  if (!el) return;
                  const size = 14 + intensity ** 2 * reach;
                  el.style.width = el.style.height = `${size}px`;
                  el.style.transform = `translate(${pt.x - size / 2}px, ${pt.y - size / 2}px)`;
                  el.style.opacity = String(clamp01(0.35 + intensity * 1.2));
                });
                if (floodRef.current) floodRef.current.style.opacity = String(clamp01((intensity - 0.55) / 0.4));
                if (textRef.current) textRef.current.style.opacity = String(1 - clamp01(intensity * 2));
              },
              // Hold the full flood of light for a beat before revealing the hero.
              onDone: () => {
                holdTimer = setTimeout(() => end(true), 280);
              },
              onError: () => end(false),
            },
          );
        })
        .catch(() => end(false));
    }

    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(leaveTimer);
      clearTimeout(holdTimer);
      if (!done) release();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Loading ${intro.carName}`}
      className={`intro-overlay fixed inset-0 z-[200] bg-espresso text-paper transition-opacity duration-500 ease-out ${
        leaving ? "opacity-0" : "opacity-100"
      }`}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />

      {/* Headlights: positioned every frame from the 3D nose of the car. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[0, 1].map((i) => (
          <div
            key={i}
            ref={(el) => {
              lightRefs.current[i] = el;
            }}
            className="absolute left-0 top-0 h-0 w-0 rounded-full bg-paper opacity-0 blur-lg"
          />
        ))}
      </div>

      <div ref={textRef} className="absolute inset-x-0 bottom-0 px-4 pb-8 sm:px-6 md:pb-12">
        <div className="mx-auto flex max-w-[90rem] items-end justify-between gap-6">
          <p className="display text-[13vw] leading-[0.8] md:text-[8.5rem]">
            Loading <span className="text-gold">{intro.carName}</span>
          </p>
          <p ref={pctRef} aria-hidden="true" className="condensed shrink-0 text-2xl font-bold tabular-nums md:text-4xl">
            00%
          </p>
        </div>
        <div
          ref={progressRef}
          role="progressbar"
          aria-label={`Loading ${intro.carName}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
          className="mx-auto mt-6 h-0.5 max-w-[90rem] bg-line-dark"
        >
          <div ref={barRef} className="h-full origin-left scale-x-0 bg-gold" />
        </div>
      </div>

      <div ref={floodRef} aria-hidden="true" className="pointer-events-none absolute inset-0 bg-paper opacity-0" />

      <button
        ref={skipRef}
        type="button"
        onClick={() => endRef.current(true)}
        className="absolute right-4 top-4 inline-flex h-11 items-center border border-line-dark px-4 text-sm font-bold uppercase tracking-[0.08em] text-paper transition-[background-color,color] duration-150 ease-out hover:bg-paper hover:text-espresso sm:right-6 sm:top-6"
      >
        Skip intro
      </button>
    </div>
  );
}
